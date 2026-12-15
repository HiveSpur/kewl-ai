import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Single canonical host for every canonical URL, og:url, sitemap entry, and
// JSON-LD url. Set SITE_URL at build time when the domain is ready.
// Placeholder until then: https://kewl-ai.example
const site = process.env.SITE_URL || "https://kewl-ai.example";

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: "always",
  },
});
