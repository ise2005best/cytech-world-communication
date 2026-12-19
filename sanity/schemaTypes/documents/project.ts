import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  description:
    "An event Cytech has produced. Pages choose which projects to show and in what order.",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      description: "Used in links to this project, e.g. /portfolio#the-experience.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "location",
      type: "string",
      description: "Shown under the title in the home page carousel.",
    }),
    defineField({
      name: "image",
      title: "Main image",
      type: "imageWithAlt",
      description: "Used on the portfolio page, and in the home carousel unless a carousel image is set.",
    }),
    defineField({
      name: "heroImage",
      title: "Home carousel image",
      type: "imageWithAlt",
      description: "Optional. A different image for the home page carousel.",
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 8,
      description: "Shown on the portfolio page.",
    }),
  ],
  orderings: [
    {
      title: "Title",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "location", media: "image" },
  },
});
