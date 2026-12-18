import { satteri, satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

import { calloutsPlugin, headingAnchorsPlugin } from "./src/markdown/plugins";
import { shikiConfig } from "./src/markdown/shiki";

export default defineConfig({
	site: "https://benjavicente.dev",
	trailingSlash: "always",
	build: { format: "directory" },
	// Every internal link is fetched on hover. With `clientPrerender`, Chromium also prerenders it,
	// so the click shows an already-rendered page.
	prefetch: { prefetchAll: true, defaultStrategy: "hover" },
	experimental: { clientPrerender: true },
	// Self-hosted Inter, preloaded, with a metric-matched fallback so text doesn't jump when it loads.
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Inter",
			cssVariable: "--font-inter",
			fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
			options: {
				variants: [
					{
						src: ["@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"],
						weight: "100 900",
						style: "normal",
					},
				],
			},
		},
	],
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
