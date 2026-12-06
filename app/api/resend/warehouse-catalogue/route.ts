import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import CatalogueRequestTemplate from "@/app/components/emails/catalogue-request-template";
import { catalogueRequestSchema } from "@/app/lib/schemas/catalogue-request";
import { sanityFetch } from "@/sanity/lib/client";
import { CATALOGUE_BY_TITLE_QUERY } from "@/sanity/lib/queries";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validationResult = catalogueRequestSchema.safeParse(body);
    if (!validationResult.success) {
      const formattedErrors = z.treeifyError(validationResult.error);
      return NextResponse.json(
        { error: "An Error occured", details: formattedErrors },
        { status: 400 }
      );
    }
    const { fullName, email, equipment } = validationResult.data;
    // The category must match an Equipment catalogue in Sanity.
    const catalogue = await sanityFetch(
      CATALOGUE_BY_TITLE_QUERY,
      { title: equipment },
      { stega: false }
    );
    if (!catalogue?.url) {
      return NextResponse.json(
        {
          error: "An Error occured",
          details: { properties: { equipment: { errors: ["Select an equipment category"] } } },
        },
        { status: 400 }
      );
    }

    // Download the PDF so it can be attached to the email. Not cached: the
    // files are large and only needed once per request.
    const fileResponse = await fetch(catalogue.url, { cache: "no-store" });
    if (!fileResponse.ok) {
      throw new Error(
        `Failed to download catalogue "${equipment}": ${fileResponse.status}`
      );
    }
    const fileBuffer = Buffer.from(await fileResponse.arrayBuffer());

    const { data, error } = await resend.emails.send({
      from: "Cytech World Communication <no-reply@cytechworld.com>",
      to: [email],
      replyTo: "no-reply@cytechworld.com",
      subject: `Your ${equipment} catalogue is attached, ${fullName}`,
      react: CatalogueRequestTemplate({
        fullName,
        equipment,
      }),
      attachments: [
        {
          filename: catalogue.attachmentName,
          content: fileBuffer,
        },
      ],
    });
    if (error) {
      console.error("Email error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Catalogue sent — check your email shortly!",
      id: data?.id,
    });
  } catch (error) {
    console.error("Form submission error:", error);
    return NextResponse.json(
      { error: "Server error processing your request" },
      { status: 500 }
    );
  }
}
