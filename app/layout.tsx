import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { sanityFetch } from "@/sanity/lib/client";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://cytechworld.com";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await sanityFetch(SETTINGS_QUERY, {}, { stega: false });
  const siteName = settings?.siteName ?? "Cytech World Communication";
  const title = settings?.defaultSeo.title ?? siteName;
  const description = settings?.defaultSeo.description;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${siteName}`,
    },
    description,
    keywords: settings?.keywords ?? undefined,
    authors: [{ name: siteName }],
    openGraph: {
      type: "website",
      locale: "en_NG",
      url: SITE_URL,
      siteName,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Analytics/>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
