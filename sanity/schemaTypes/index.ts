import type { SchemaTypeDefinition } from "sanity";
import { catalogue } from "./documents/catalogue";
import { project } from "./documents/project";
import { ctaBand } from "./objects/cta-band";
import { imageWithAlt } from "./objects/image-with-alt";
import { link } from "./objects/link";
import { projectLink } from "./objects/project-link";
import { richText } from "./objects/rich-text";
import { seo } from "./objects/seo";
import {
  aboutPage,
  contactPage,
  homePage,
  portfolioPage,
  servicesPage,
} from "./singletons/pages";
import { siteSettings } from "./singletons/site-settings";

/** Document types that exist exactly once, with a fixed _id equal to the type name. */
export const singletonTypes = [
  siteSettings,
  homePage,
  aboutPage,
  servicesPage,
  portfolioPage,
  contactPage,
];

export const singletonTypeNames = new Set<string>(
  singletonTypes.map((t) => t.name),
);

export const schemaTypes: SchemaTypeDefinition[] = [
  // objects
  seo,
  imageWithAlt,
  link,
  ctaBand,
  projectLink,
  richText,
  // collections
  project,
  catalogue,
  // singletons
  ...singletonTypes,
];
