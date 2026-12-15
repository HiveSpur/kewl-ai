import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Single canonical host for every canonical URL, og:url, sitemap entry, and
// JSON-LD url. Production builds set SITE_URL to this same value.
const site = process.env.SITE_URL || "https://kewl-ai.com";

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
