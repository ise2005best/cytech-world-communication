import { defineField, defineType } from "sanity";

export const link = defineType({
  name: "link",
  title: "Button",
  type: "object",
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Link",
      type: "string",
      description:
        "A page on this site (e.g. /contact-us) or a full URL (https://…).",
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value) return true;
          return /^(\/|#|https?:\/\/|mailto:|tel:)/.test(value)
            ? true
            : "Start with /, #, https://, mailto: or tel:";
        }),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "href" },
  },
});
