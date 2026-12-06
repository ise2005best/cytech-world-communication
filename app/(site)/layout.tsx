import { draftMode } from "next/headers";
import { stegaClean } from "next-sanity";
import DraftModeTools from "@/app/components/draft-mode-tools";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import StructuredData from "@/app/components/structured-data";
import { sanityFetch } from "@/sanity/lib/client";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await sanityFetch(SETTINGS_QUERY);
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <>
      <StructuredData settings={stegaClean(settings)} />
      <Navbar />
      {children}
      <Footer settings={settings} />
      {isDraftMode && <DraftModeTools />}
    </>
  );
}
