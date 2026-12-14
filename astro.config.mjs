import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// kewl-ai.com currently redirects to a parked page, so the canonical host is
// the published site. Override at build time with SITE_URL when that host is known.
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
