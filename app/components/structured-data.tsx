import type { SETTINGS_QUERY_RESULT } from "@/sanity/types";

const SITE_URL = "https://cytechworld.com";

const StructuredData = ({ settings }: { settings: SETTINGS_QUERY_RESULT }) => {
  if (!settings) return null;

  const { address } = settings;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.siteName,
    description: settings.defaultSeo.description,
    url: SITE_URL,
    logo: `${SITE_URL}/cytech_logo.png`,
    telephone: settings.phone,
    email: settings.email,
    foundingDate: settings.foundingYear ?? undefined,
    address: address
      ? {
          "@type": "PostalAddress",
          streetAddress: address.streetAddress,
          addressLocality: address.locality,
          postalCode: address.postalCode,
          addressCountry: address.countryCode,
        }
      : undefined,
    sameAs: settings.socialLinks?.map((link) => link.url),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export default StructuredData;
