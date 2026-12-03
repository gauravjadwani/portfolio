# gaurav-website

Personal site built with [Astro](https://astro.build). Static output, no server needed.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Editing content

- **Bio, experience, skills, links:** `src/data/site.ts`
- **Blog posts:** add a Markdown file to `src/content/blog/` (frontmatter: title, description, date, tags; `draft: true` hides it)
- **Domain:** set `site` in `astro.config.mjs` (used for RSS + sitemap)

## Deploy (Cloudflare Pages / Vercel / Netlify)

Connect this GitHub repo and use:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20+

Every push to `main` redeploys automatically.
