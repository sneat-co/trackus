// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Custom domain (moodometer.app) pending zone creation; no base path needed.
  site: "https://moodometer.app",
  output: "static",
  outDir: "./dist",
  integrations: [sitemap()],
});
