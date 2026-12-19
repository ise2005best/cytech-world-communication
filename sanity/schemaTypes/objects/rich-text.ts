import { defineArrayMember, defineType } from "sanity";

/**
 * Paragraphs with bold only. Headings, lists and links are left out on
 * purpose: layout and styling stay in code.
 */
export const richText = defineType({
  name: "richText",
  title: "Text",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [{ title: "Normal", value: "normal" }],
      lists: [],
      marks: {
        decorators: [{ title: "Bold", value: "strong" }],
        annotations: [],
      },
    }),
  ],
});
