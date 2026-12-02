import { defineField, defineType } from "sanity";

export const catalogue = defineType({
  name: "catalogue",
  title: "Equipment catalogue",
  type: "document",
  description:
    "A PDF catalogue emailed to visitors who request it on the services page.",
  fields: [
    defineField({
      name: "title",
      title: "Equipment category",
      type: "string",
      description: "Shown in the catalogue request form's dropdown.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "file",
      title: "Catalogue PDF",
      type: "file",
      options: { accept: "application/pdf" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "attachmentName",
      title: "Attachment file name",
      type: "string",
      description: "The file name the visitor sees in the email, e.g. Cytech-Sound-Systems-Catalogue.pdf.",
      validation: (rule) =>
        rule
          .required()
          .regex(/^[\w.-]+\.pdf$/i, { name: "PDF file name without spaces" }),
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Position in the dropdown. Lower numbers come first.",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Dropdown order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "attachmentName" },
  },
});
