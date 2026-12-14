# kewl-ai

Marketing site for kewl-ai, plain-language AI consulting for small businesses and individuals.

The site is a static Astro app. Every “get in touch” link opens an email to glenna@kewl-ai.com. There is no form and no database.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The static site is written to `dist/`.

Set `SITE_URL` when building for a real host so the canonical URL, Open Graph tags, and sitemap point at that host:

```bash
SITE_URL=https://example.com npm run build
```
