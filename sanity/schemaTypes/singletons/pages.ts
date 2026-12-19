import { defineArrayMember, defineField, defineType } from "sanity";
import {
  buttonField,
  ctaField,
  headingField,
  pageGroups,
  richTextField,
  section,
  seoField,
  textField,
} from "./helpers";

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  groups: pageGroups,
  fields: [
    seoField,
    defineField({
      name: "heroSlides",
      title: "Hero carousel",
      type: "array",
      group: "content",
      description: "Projects shown in the full-screen carousel, in order.",
      of: [defineArrayMember({ type: "projectLink" })],
      validation: (rule) => rule.min(1),
    }),
    section("intro", "Intro", [
      headingField,
      buttonField,
      richTextField(),
    ]),
    section("scaleCard", "Built for every scale card", [
      headingField,
      textField(),
      buttonField,
      defineField({
        name: "gallery",
        type: "array",
        description: "Images in the side-scrolling strip next to the card.",
        of: [defineArrayMember({ type: "imageWithAlt" })],
      }),
    ]),
    section("partners", "Trusted partners", [
      headingField,
      textField(),
      defineField({
        name: "logos",
        type: "array",
        description: "Logos in the scrolling strip, in order.",
        of: [
          defineArrayMember({
            type: "object",
            name: "partner",
            fields: [
              defineField({
                name: "name",
                type: "string",
                validation: (rule) => rule.required(),
              }),
              defineField({
                name: "logo",
                type: "image",
                validation: (rule) => rule.required(),
              }),
            ],
            preview: { select: { title: "name", media: "logo" } },
          }),
        ],
      }),
    ]),
    section("distribution", "Equipment distribution & installation", [
      headingField,
      textField(),
      buttonField,
    ]),
    section("equipment", "Premium equipment", [
      headingField,
      textField(),
      defineField({
        name: "items",
        title: "Equipment cards",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            name: "equipmentItem",
            fields: [
              defineField({
                name: "heading",
                type: "string",
                validation: (rule) => rule.required(),
              }),
              defineField({ name: "description", type: "text", rows: 3 }),
            ],
            preview: { select: { title: "heading", subtitle: "description" } },
          }),
        ],
      }),
    ]),
    ctaField,
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  groups: pageGroups,
  fields: [
    seoField,
    defineField({ ...headingField, group: "content" }),
    defineField({ ...richTextField("intro"), group: "content" }),
    defineField({
      name: "featuredProjects",
      type: "array",
      group: "content",
      description: "The list of productions, in order. Each links to the portfolio.",
      of: [defineArrayMember({ type: "projectLink" })],
    }),
    defineField({ ...textField("closingText"), group: "content" }),
    section("brandEcosystem", "Brand ecosystem", [
      headingField,
      richTextField(),
      defineField({ name: "logo", type: "imageWithAlt" }),
    ]),
    ctaField,
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});

export const servicesPage = defineType({
  name: "servicesPage",
  title: "Services page",
  type: "document",
  groups: pageGroups,
  fields: [
    seoField,
    defineField({ ...headingField, group: "content" }),
    defineField({ ...textField("intro"), group: "content" }),
    section("distribution", "Equipment distribution & installation", [
      headingField,
      richTextField(),
      buttonField,
    ]),
    section("offerings", "What we offer", [
      headingField,
      defineField({
        name: "items",
        type: "array",
        of: [defineArrayMember({ type: "string" })],
      }),
    ]),
    section(
      "catalogue",
      "Warehouse catalogue",
      [headingField, textField()],
      "The dropdown options and PDFs come from Equipment catalogues.",
    ),
    ctaField,
  ],
  preview: { prepare: () => ({ title: "Services page" }) },
});

export const portfolioPage = defineType({
  name: "portfolioPage",
  title: "Portfolio page",
  type: "document",
  groups: pageGroups,
  fields: [
    seoField,
    section("hero", "Hero", [
      headingField,
      textField(),
      defineField({ name: "image", type: "imageWithAlt" }),
    ]),
    defineField({
      name: "projects",
      type: "array",
      group: "content",
      description: "Projects in the portfolio carousel, in order.",
      of: [
        defineArrayMember({ type: "reference", to: [{ type: "project" }] }),
      ],
      validation: (rule) => rule.unique(),
    }),
    section("catalogueCta", "Warehouse catalogue", [
      headingField,
      textField(),
      buttonField,
    ]),
    ctaField,
  ],
  preview: { prepare: () => ({ title: "Portfolio page" }) },
});

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  groups: pageGroups,
  fields: [
    seoField,
    defineField({ ...headingField, group: "content" }),
    defineField({ ...textField("intro"), group: "content" }),
    section("form", "Form introduction", [headingField, textField()]),
    ctaField,
  ],
  preview: { prepare: () => ({ title: "Contact page" }) },
});
