import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/app/components/cta-band";
import PortfolioCarousel from "@/app/components/portfolio-carousel";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { pageMetadata } from "@/sanity/lib/metadata";
import { PORTFOLIO_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const portfolio = await sanityFetch(PORTFOLIO_QUERY, {}, { stega: false });
  return pageMetadata(portfolio?.seo, "/portfolio");
}

const Portfolio = async () => {
  const portfolio = await sanityFetch(PORTFOLIO_QUERY);
  if (!portfolio) notFound();

  const { hero, catalogueCta } = portfolio;
  const heroImageUrl = hero?.image?.asset
    ? urlFor(hero.image).width(2400).auto("format").url()
    : undefined;

  return (
    <div className="bg-[#1E1E1E]">
      <div className="relative md:h-[90vh] h-[80vh] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center "
          role={hero?.image?.alt ? "img" : undefined}
          aria-label={hero?.image?.alt ?? undefined}
          style={
            heroImageUrl
              ? { backgroundImage: `url('${heroImageUrl}')` }
              : undefined
          }
        />
        <div className="pointer-events-none absolute inset-0 bg-radial from-[#9F9F9F]/10 to-[#5E5E5E]" />
        <div className="flex flex-col px-10 absolute bottom-1/4 md:left-10">
          <h1 className="md:text-7xl text-4xl font-headings uppercase text-white  font-primary">
            {hero?.heading}
          </h1>
          <p className="font-primary md:text-2xl text-sm font-body-wide text-white mt-6 md:mt-12">
            {hero?.body}
          </p>
        </div>
      </div>
      <div className="lg:h-1 border-b border-gray-500 border-dashed bg-[#1E1E1E]" />
      <div className="flex flex-col h-full justify-center items-start md:py-12 lg:mx-4  ">
        <PortfolioCarousel slides={portfolio.projects ?? []} />
      </div>
      <div className="lg:h-1 border-b border-gray-500 border-dashed lg:py-10 " />
      {catalogueCta && (
        <div className="py-12 mx-6 md:py-32 md:mx-36 max-w-6xl">
          <div className="flex flex-col gap-8">
            <p className="font-primary font-header-wide font-black uppercase md:text-[40px] text-2xl text-white ">
              {catalogueCta.heading}
            </p>
            <div className="flex flex-col gap-3 font-primary font-desktop-body md:text-2xl text-sm text-white">
              <p>{catalogueCta.body}</p>
            </div>
            {catalogueCta.button && (
              <Link
                href={catalogueCta.button.href}
                className="bg-white uppercase font-secondary md:text-sm text-xs py-2.5 px-2 rounded-4xl w-fit text-black"
              >
                {catalogueCta.button.label}
              </Link>
            )}
          </div>
        </div>
      )}
      <CtaBand cta={portfolio.cta} />
    </div>
  );
};

export default Portfolio;
