# gaurav-website

Personal site built with [Zola](https://www.getzola.org) (0.23+). Static output, no server needed.

> An earlier Astro version of the same site is parked in [`astro/`](astro/). It is not used for deployment.

## Develop

```bash
brew install zola
zola serve       # http://127.0.0.1:1111 with live reload
zola build       # outputs to public/
```

## Editing content

- **Bio, experience, skills, links:** `[extra]` section of `config.toml`
- **Blog posts:** add a Markdown file to `content/blog/` (TOML frontmatter between `+++`: title, description, date, `[taxonomies] tags`; `draft = true` hides it)
- **Styles:** `static/css/main.css`
- **Domain:** set `base_url` in `config.toml`

## Deploy (Cloudflare Pages)

Connect this GitHub repo and use:

- Framework preset: Zola (or None)
- Build command: `zola build`
- Output directory: `public`
- Environment variable: `ZOLA_VERSION` = `0.23.6`

Every push to `main` redeploys automatically.
