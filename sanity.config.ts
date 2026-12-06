"use client";

/**
 * Sanity Studio, mounted at /studio by app/studio/[[...tool]]/page.tsx.
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes, singletonTypeNames } from "./sanity/schemaTypes";
import { locations, mainDocuments } from "./sanity/presentation";
import { structure } from "./sanity/structure";

const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "cytech",
  title: "Cytech World Communication",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "New document" menu.
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypeNames.has(schemaType)),
  },
  document: {
    // Singletons can't be deleted, duplicated or unpublished.
    actions: (actions, { schemaType }) =>
      singletonTypeNames.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
  },
  plugins: [
    structureTool({ structure }),
    presentationTool({
      title: "Preview",
      resolve: { locations, mainDocuments },
      previewUrl: {
        previewMode: { enable: "/api/draft-mode/enable" },
      },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
