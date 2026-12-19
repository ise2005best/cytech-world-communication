import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "seo", title: "SEO", default: true },
    { name: "contact", title: "Contact & footer" },
  ],
  fields: [
    defineField({
      name: "siteName",
      type: "string",
      group: "seo",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "defaultSeo",
      title: "Default SEO",
      type: "seo",
      group: "seo",
      description: "Used when a page doesn't set its own.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "keywords",
      type: "array",
      group: "seo",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "foundingYear",
      type: "string",
      group: "seo",
      validation: (rule) => rule.regex(/^\d{4}$/, { name: "year" }),
    }),
    defineField({
      name: "phone",
      type: "string",
      group: "contact",
      description: "International format, e.g. +2348023424402.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "email",
      type: "string",
      group: "contact",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "address",
      title: "Main office address",
      type: "object",
      group: "contact",
      fields: [
        defineField({
          name: "display",
          title: "Address as shown in the footer",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "streetAddress",
          type: "string",
          description: "For search engines.",
        }),
        defineField({ name: "locality", title: "City", type: "string" }),
        defineField({ name: "postalCode", type: "string" }),
        defineField({
          name: "countryCode",
          type: "string",
          description: "Two-letter code, e.g. NG.",
          validation: (rule) => rule.length(2).uppercase(),
        }),
      ],
    }),
    defineField({
      name: "socialLinks",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          type: "object",
          name: "socialLink",
          fields: [
            defineField({
              name: "platform",
              type: "string",
              options: {
                list: [
                  { title: "Instagram", value: "instagram" },
                  { title: "YouTube", value: "youtube" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              type: "url",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "platform", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "copyrightHolder",
      type: "string",
      group: "contact",
      description: "Shown in the footer as © <current year> <this text>.",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
});
