import { defineConfig } from "cf/config";

// Assets-only Worker: `pnpm build` writes `dist/`, CI deploys it with `cf deploy dist`.
// `_headers` and `_redirects` in `dist/` work the same as they did on Pages.
export default defineConfig({
	worker: {
		name: "benjavicente-dev",
		compatibilityDate: "2026-12-17",
		assets: {
			// `/blog/post` redirects to `/blog/post/`, matching `trailingSlash: "always"` in Astro.
			htmlHandling: "auto-trailing-slash",
			// Unknown URLs get `dist/404.html` with a 404 status.
			notFoundHandling: "404-page",
		},
		domains: ["benjavicente.dev"],
	},
});
