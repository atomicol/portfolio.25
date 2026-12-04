# Keven Hernandez portfolio

A React and TypeScript portfolio scaffolded with the local `new-react` command. Vite+ builds the app, and React Router prerenders the pages and MDX posts.

## Local development

The template pins pnpm 12.26.0. Use the Vite+ CLI with Node.js 22.18 or newer.

```sh
vp install
vp run dev
```

To check and preview the production build:

```sh
vp run build
vp run preview
```

## Content

Edit `data/personal-info.json` for the portfolio, experience, skills, projects, and contact details. Add an MDX file with YAML frontmatter to `content/blog/blogs/` to publish a post at `/blog/<filename>` on the next build. Copy the existing post’s frontmatter to get started.

## Hosting

The production files are in `build/client`. Serve each route’s directory index and any files under `assets/`. For Vercel, `vercel.json` sets the static output directory and response headers. Vercel Web Analytics uses the Vercel deployment’s analytics endpoint when enabled.

Set `VITE_SITE_URL` to the public origin if you want article share links included in the prerendered HTML. Without it, the links use the current origin after the page loads.

The previous design was inspired by [jsantanders.dev](https://github.com/jsantanders/jsantanders.dev).
