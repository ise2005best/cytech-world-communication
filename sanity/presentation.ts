import { defineDocuments, defineLocations } from "sanity/presentation";

/**
 * Tells the Presentation tool which page shows which document, so it can
 * open the right page for a document and list "Used on" links.
 */

const pages = {
  home: { title: "Home", href: "/" },
  about: { title: "About us", href: "/about-us" },
  services: { title: "Services", href: "/services" },
  portfolio: { title: "Portfolio", href: "/portfolio" },
  contact: { title: "Contact us", href: "/contact-us" },
};

/** When a page is open in the preview, edit this document by default. */
export const mainDocuments = defineDocuments([
  { route: "/", filter: `_type == "homePage" && _id == "homePage"` },
  { route: "/about-us", filter: `_type == "aboutPage" && _id == "aboutPage"` },
  { route: "/services", filter: `_type == "servicesPage" && _id == "servicesPage"` },
  { route: "/portfolio", filter: `_type == "portfolioPage" && _id == "portfolioPage"` },
  { route: "/contact-us", filter: `_type == "contactPage" && _id == "contactPage"` },
]);

export const locations = {
  homePage: defineLocations({ locations: [pages.home] }),
  aboutPage: defineLocations({ locations: [pages.about] }),
  servicesPage: defineLocations({ locations: [pages.services] }),
  portfolioPage: defineLocations({ locations: [pages.portfolio] }),
  contactPage: defineLocations({ locations: [pages.contact] }),
  siteSettings: defineLocations({
    message: "Used in the footer and search results on every page",
    locations: Object.values(pages),
  }),
  catalogue: defineLocations({ locations: [pages.services] }),
  project: defineLocations({
    select: { title: "title" },
    resolve: () => ({
      locations: [pages.portfolio, pages.home, pages.about],
    }),
  }),
};
