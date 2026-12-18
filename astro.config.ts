import { satteri, satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

import { calloutsPlugin, headingAnchorsPlugin } from "./src/markdown/plugins";
import { shikiColorsCss, shikiConfig } from "./src/markdown/shiki";

export default defineConfig({
	site: "https://benjavicente.dev",
	trailingSlash: "always",
	build: { format: "directory" },
	// Every internal link is fetched on hover, so the client router swaps in an already-downloaded page.
	prefetch: { prefetchAll: true, defaultStrategy: "hover" },
	// Inter 4 from Fontsource (weight + optical-size axes), downloaded at build time and served
	// from this site, preloaded, with a metric-matched fallback so text doesn't jump when it loads.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: "Inter",
			cssVariable: "--font-inter",
			weights: ["100 900"],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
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
		plugins: [tailwindcss(), shikiColorsCss()],
	},
});
