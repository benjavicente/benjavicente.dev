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
	// Inter 4 (weight + optical-size axes) from the installed Fontsource package, so builds need no
	// network. Served from this site, preloaded, with a metric-matched fallback so text doesn't jump.
	fonts: [
		{
			provider: fontProviders.npm({ remote: false }),
			options: { package: "@fontsource-variable/inter", file: "standard.css" },
			name: "Inter",
			cssVariable: "--font-inter",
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
