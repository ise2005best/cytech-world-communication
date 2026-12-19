import { defineField, type FieldDefinition } from "sanity";

/** Field groups shared by every page singleton. */
export const pageGroups = [
  { name: "content", title: "Content", default: true },
  { name: "seo", title: "SEO" },
];

export const seoField = defineField({
  name: "seo",
  title: "SEO",
  type: "seo",
  group: "seo",
  validation: (rule) => rule.required(),
});

export const ctaField = defineField({
  name: "cta",
  title: "Call to action band",
  type: "ctaBand",
  group: "content",
});

/** A collapsible group of fields that matches one section of a page. */
export const section = (
  name: string,
  title: string,
  fields: FieldDefinition[],
  description?: string,
) =>
  defineField({
    name,
    title,
    type: "object",
    group: "content",
    description,
    options: { collapsible: true, collapsed: false },
    fields,
  });

export const headingField = defineField({
  name: "heading",
  type: "string",
  validation: (rule) => rule.required(),
});

export const textField = (name = "body", title?: string) =>
  defineField({ name, title, type: "text", rows: 4 });

export const richTextField = (name = "body", title?: string) =>
  defineField({ name, title, type: "richText" });

export const buttonField = defineField({ name: "button", type: "link" });
