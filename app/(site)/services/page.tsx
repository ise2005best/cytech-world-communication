import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import { stegaClean } from "next-sanity";
import Button from "@/app/components/button";
import CatalogueRequestForm from "@/app/components/catalogue-request-form";
import CtaBand from "@/app/components/cta-band";
import RichText from "@/app/components/rich-text";
import { sanityFetch } from "@/sanity/lib/client";
import { pageMetadata } from "@/sanity/lib/metadata";
import { SERVICES_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const services = await sanityFetch(SERVICES_QUERY, {}, { stega: false });
  return pageMetadata(services?.seo, "/services");
}

const Services = async () => {
  const services = await sanityFetch(SERVICES_QUERY);
  if (!services) notFound();

  const { distribution, offerings, catalogue } = services;

  return (
    <div className="bg-[#0F0F0F]">
      <div className="flex flex-col justify-center items-start py-12 md:mt-28 mt-52 mx-6 md:py-32 md:mx-36 max-w-6xl xl:mx-auto ">
        <h1 className="font-primary font-head uppercase text-[32px] md:text-7xl max-w-4xl font-semibold text-white">
          {services.heading}
        </h1>
        {services.intro && (
          <p className="font-primary font-desktop-body md:text-2xl text-sm text-white mt-6 md:mt-12">
            {services.intro}
          </p>
        )}
        {distribution && (
          <div className="flex flex-col md:gap-10 gap-6 mt-6 md:mt-12">
            <h3 className="font-primary font-headings uppercase md:text-[40px] text-2xl text-white">
              {distribution.heading}
            </h3>
            <RichText
              value={distribution.body}
              className="font-primary font-desktop-body md:text-2xl text-sm text-white"
            />
            {distribution.button && (
              <Button href={distribution.button.href} variant="dark">
                {" "}
                {distribution.button.label}
              </Button>
            )}
          </div>
        )}

        {offerings && (
          <div className="flex flex-col md:gap-10 gap-6 mt-16 md:mt-28">
            <h3 className="font-primary font-headings uppercase md:text-[40px] text-2xl text-white">
              {offerings.heading}
            </h3>
            <div className="flex flex-col gap-4">
              {offerings.items?.map((offering, index) => (
                <div
                  key={`${index}-${offering}`}
                  className="flex flex-row items-center gap-1"
                >
                  <X className="md:w-8 md:h-8 w-6 h-6 text-white" />
                  <p className="font-primary font-body-wider md:text-2xl text-base text-white">
                    {offering}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {catalogue && (
          <div className="flex w-full flex-col md:gap-10 gap-6 mt-16 md:mt-28 items-center justify-center mx-auto">
            <p className="font-primary font-headings uppercase md:text-[40px] text-2xl text-white">
              {catalogue.heading}
            </p>
            <p className="font-primary font-desktop-body md:text-2xl text-sm text-white max-w-4xl ">
              {catalogue.body}
            </p>
            <div className="w-full md:max-w-3xl xl:max-w-4xl">
              <CatalogueRequestForm
                categories={stegaClean(services.catalogueCategories)}
              />
            </div>
          </div>
        )}
      </div>
      <CtaBand cta={services.cta} />
    </div>
  );
};

export default Services;
