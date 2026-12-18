# [benjavicente.dev](https://benjavicente.dev)

Personal site and blog built with:

- [Astro](https://astro.build/), fully static.
- [MDX](https://mdxjs.com/) posts compiled by [Sätteri](https://docs.astro.build/en/reference/markdown-processors/satteri/), Astro's Rust Markdown pipeline.
- [Solid](https://www.solidjs.com/) for the few interactive components, loaded as islands.
- [TailwindCSS](https://tailwindcss.com/) for styling.
- [Shiki](https://shiki.style/) for code highlighting.
- [Satori](https://github.com/vercel/satori) and [resvg](https://github.com/thx/resvg-js) for link preview images, generated at build time.

Each post is a folder in `src/content/blog/<slug>/` with an `index.mdx` and the images or components it uses.

Deployed to Cloudflare Workers (static assets) via GitHub Actions, configured in `cloudflare.config.ts`.
