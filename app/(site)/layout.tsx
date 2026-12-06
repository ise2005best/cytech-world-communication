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

  return (
    <>
      <StructuredData settings={settings} />
      <Navbar />
      {children}
      <Footer settings={settings} />
    </>
  );
}
