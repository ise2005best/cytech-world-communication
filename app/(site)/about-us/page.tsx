import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/app/components/cta-band";
import RichText from "@/app/components/rich-text";
import SanityImage from "@/app/components/sanity-image";
import { sanityFetch } from "@/sanity/lib/client";
import { pageMetadata } from "@/sanity/lib/metadata";
import { ABOUT_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const about = await sanityFetch(ABOUT_QUERY, {}, { stega: false });
  return pageMetadata(about?.seo, "/about-us");
}

const AboutUs = async () => {
  const about = await sanityFetch(ABOUT_QUERY);
  if (!about) notFound();

  const { brandEcosystem } = about;

  return (
    <div className="bg-[#1E1E1E]">
      <div className="flex flex-col justify-center items-start py-12 md:mt-28 mt-52 mx-6 md:py-32 md:mx-36 max-w-6xl">
        <h3 className="font-primary font-head uppercase text-[32px] md:text-7xl max-w-4xl font-semibold text-white">
          {about.heading}
        </h3>
        <div className="flex flex-col gap-6 font-primary font-desktop-body md:text-2xl text-sm text-white mt-6 md:mt-12">
          <RichText value={about.intro} />
        </div>
        <div className="flex flex-col gap-6 font-primary font-headings md:text-2xl text-base text-white mt-6 md:mt-12">
          {about.featuredProjects?.map((event) => (
            <Link
              key={event._key}
              href={event.slug ? `/portfolio#${event.slug}` : "/portfolio"}
              className="w-fit transition duration-300 hover:text-primary"
            >
              {event.label}
            </Link>
          ))}
        </div>
        {about.closingText && (
          <p className="font-primary font-desktop-body md:text-2xl text-sm text-white mt-6 md:mt-12">
            {about.closingText}
          </p>
        )}
        {brandEcosystem && (
          <div className="flex flex-col gap-8">
            <p className="font-primary font-header-wide font-black uppercase md:text-[40px] text-2xl text-white mt-6 md:mt-12">
              {brandEcosystem.heading}
            </p>
            <div className="flex flex-col gap-3 font-primary font-desktop-body md:text-2xl text-sm text-white">
              <RichText
                value={brandEcosystem.body}
                strongClassName="font-black font-display uppercase"
              />
              <SanityImage
                image={brandEcosystem.logo}
                width={853}
                loading="eager"
                className="md:h-20 h-14 w-fit"
              />
            </div>
          </div>
        )}
      </div>
      <CtaBand cta={about.cta} />
    </div>
  );
};

export default AboutUs;
