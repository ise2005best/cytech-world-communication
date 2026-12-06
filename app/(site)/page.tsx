import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomeContent from "@/app/components/home-content";
import { sanityFetch } from "@/sanity/lib/client";
import { pageMetadata } from "@/sanity/lib/metadata";
import { HOME_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const home = await sanityFetch(HOME_QUERY, {}, { stega: false });
  return pageMetadata(home?.seo, "/");
}

export default async function Home() {
  const home = await sanityFetch(HOME_QUERY);
  if (!home) notFound();

  return <HomeContent content={home} />;
}
