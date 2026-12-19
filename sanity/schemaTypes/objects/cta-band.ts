import { defineField, defineType } from "sanity";

export const ctaBand = defineType({
  name: "ctaBand",
  title: "Call to action band",
  type: "object",
  description: "The grey band near the bottom of the page.",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "button",
      type: "link",
      validation: (rule) => rule.required(),
    }),
  ],
});
