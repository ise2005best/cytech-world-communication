import { defineQuery } from "next-sanity";

// Image fields that next-sanity's <Image> needs: the asset URL and size, plus
// the crop and hotspot set in the Studio.
const imageFields = /* groq */ `
  alt,
  crop,
  hotspot,
  asset->{ _id, url, metadata { lqip, dimensions { width, height } } }
`;

export const SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  siteName,
  defaultSeo,
  keywords,
  foundingYear,
  phone,
  email,
  address,
  socialLinks[]{ _key, platform, url },
  copyrightHolder
}`);

export const HOME_QUERY = defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  seo,
  heroSlides[]{
    _key,
    "title": coalesce(label, project->title),
    "location": project->location,
    "image": coalesce(project->heroImage, project->image){ ${imageFields} }
  },
  intro,
  scaleCard{ heading, body, button, gallery[]{ _key, ${imageFields} } },
  partners{ heading, body, logos[]{ _key, name, logo{ ${imageFields} } } },
  distribution,
  equipment,
  cta
}`);

export const ABOUT_QUERY = defineQuery(`*[_type == "aboutPage" && _id == "aboutPage"][0]{
  seo,
  heading,
  intro,
  featuredProjects[]{
    _key,
    "label": coalesce(label, project->title),
    "slug": project->slug.current
  },
  closingText,
  brandEcosystem{ heading, body, logo{ ${imageFields} } },
  cta
}`);

export const SERVICES_QUERY = defineQuery(`*[_type == "servicesPage" && _id == "servicesPage"][0]{
  seo,
  heading,
  intro,
  distribution,
  offerings,
  catalogue,
  cta,
  "catalogueCategories": *[_type == "catalogue" && defined(file.asset)] | order(order asc).title
}`);

export const PORTFOLIO_QUERY = defineQuery(`*[_type == "portfolioPage" && _id == "portfolioPage"][0]{
  seo,
  hero{ heading, body, image{ ${imageFields} } },
  projects[]->{
    _id,
    title,
    "slug": slug.current,
    description,
    image{ ${imageFields} }
  },
  catalogueCta,
  cta
}`);

export const CONTACT_QUERY = defineQuery(`*[_type == "contactPage" && _id == "contactPage"][0]{
  seo,
  heading,
  intro,
  form,
  cta
}`);

export const CATALOGUE_BY_TITLE_QUERY = defineQuery(`*[
  _type == "catalogue" && title == $title
][0]{
  attachmentName,
  "url": file.asset->url
}`);
