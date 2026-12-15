# Kewl AI

Marketing site for Kewl AI, an AI advisory practice for businesses and individuals.

The site is a static Astro app. Every consultation link opens an email to glenna@kewl-ai.com. There is no form and no database.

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

The canonical host is `https://kewl-ai.com`, read from `SITE_URL` in `astro.config.mjs`. Production builds set that same value:

```bash
SITE_URL=https://kewl-ai.com npm run build
```

Netlify builds from `netlify.toml` with `SITE_URL=https://kewl-ai.com` and publishes `dist/`. Pushing `main` also runs `.github/workflows/deploy.yml`, which publishes `dist/` to the orphan branch `deploy`.
