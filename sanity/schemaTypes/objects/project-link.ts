import { defineField, defineType } from "sanity";

/**
 * A reference to a project, with an optional label that replaces the
 * project's title in this one place (e.g. "AFRIMA" in the home carousel
 * vs "AFRIMA Awards/Village" in the portfolio).
 */
export const projectLink = defineType({
  name: "projectLink",
  title: "Project",
  type: "object",
  fields: [
    defineField({
      name: "project",
      type: "reference",
      to: [{ type: "project" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      title: "Label override",
      type: "string",
      description: "Leave blank to use the project's title.",
    }),
  ],
  preview: {
    select: {
      label: "label",
      title: "project.title",
      media: "project.image",
    },
    prepare: ({ label, title, media }) => ({
      title: label || title || "No project selected",
      subtitle: label && title ? `Project: ${title}` : undefined,
      media,
    }),
  },
});
