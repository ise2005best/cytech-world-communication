import { loadEnvConfig } from "@next/env";
import { defineCliConfig } from "sanity/cli";

// Let the Sanity CLI read the same .env.local the Next.js app uses.
loadEnvConfig(process.cwd());

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  },
  typegen: {
    path: "./sanity/lib/**/*.ts",
    schema: "./sanity/extract.json",
    generates: "./sanity/types.ts",
  },
});
