import { satteri, satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { calloutsPlugin, headingAnchorsPlugin } from "./src/markdown/plugins";
import { shikiConfig } from "./src/markdown/shiki";

export default defineConfig({
	site: "https://benjavicente.dev",
	trailingSlash: "always",
	build: { format: "directory" },
	// Post links opt in with `data-astro-prefetch`, so only hovered posts are fetched.
	prefetch: { defaultStrategy: "hover" },
	integrations: [mdx(), solid()],
	markdown: {
		// Sätteri: Astro's Rust Markdown/MDX pipeline (pulldown-cmark + Oxc).
		processor: satteri({
			features: { directive: true },
			mdastPlugins: [calloutsPlugin],
			// Heading ids must exist before the anchors wrap the heading content.
			hastPlugins: [satteriHeadingIdsPlugin(), headingAnchorsPlugin],
		}),
		shikiConfig,
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
