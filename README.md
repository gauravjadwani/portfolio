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

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds with Zola and publishes on every push to `main`.

1. Push this repo to GitHub.
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push (or run the workflow manually from the Actions tab).

The workflow sets `base_url` from the Pages URL automatically, so it works for
`username.github.io` repos, project repos (`username.github.io/repo/`) and custom domains.
