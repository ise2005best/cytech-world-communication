import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { SANITY_CACHE_TAG } from "@/sanity/lib/client";

/**
 * Called by a Sanity webhook whenever content is published, so the site shows
 * the change without a redeploy. The webhook signs each request with
 * SANITY_REVALIDATE_SECRET.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "SANITY_REVALIDATE_SECRET is not set" },
      { status: 500 }
    );
  }

  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(
      req,
      secret
    );
    if (!isValidSignature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    // Expire immediately so the next visitor gets the new content.
    revalidateTag(SANITY_CACHE_TAG, { expire: 0 });

    return NextResponse.json({ revalidated: true, type: body?._type ?? null });
  } catch (error) {
    console.error("Revalidation error:", error);
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
