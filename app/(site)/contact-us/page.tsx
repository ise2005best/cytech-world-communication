import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaBand from "@/app/components/cta-band";
import ServiceRequestForm from "@/app/components/service-request-form";
import { sanityFetch } from "@/sanity/lib/client";
import { pageMetadata } from "@/sanity/lib/metadata";
import { CONTACT_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const contact = await sanityFetch(CONTACT_QUERY, {}, { stega: false });
  return pageMetadata(contact?.seo, "/contact-us");
}

const ContactUs = async () => {
  const contact = await sanityFetch(CONTACT_QUERY);
  if (!contact) notFound();

  return (
    <div className="bg-[#0F0F0F]">
      <div className="flex flex-col justify-center items-start py-12 md:mt-28 mt-52 mx-6 md:py-32 md:mx-36 max-w-6xl">
        <h1 className="font-primary font-head uppercase text-[32px] md:text-7xl max-w-4xl font-semibold text-white">
          {contact.heading}
        </h1>
        {contact.intro && (
          <p className="font-primary font-desktop-body md:text-2xl text-sm text-white mt-6 md:mt-12">
            {contact.intro}
          </p>
        )}
        <div className="flex flex-col md:gap-10 gap-6 mt-18 md:mt-24 justify-center md:mx-16">
          {contact.form && (
            <>
              <h1 className="font-primary font-head uppercase text-[32px] md:text-[40px] max-w-4xl font-semibold text-white">
                {contact.form.heading}
              </h1>
              <p className="font-primary font-desktop-body md:text-2xl text-sm text-white">
                {contact.form.body}
              </p>
            </>
          )}
          <ServiceRequestForm />
        </div>
      </div>
      <CtaBand cta={contact.cta} />
    </div>
  );
};

export default ContactUs;
