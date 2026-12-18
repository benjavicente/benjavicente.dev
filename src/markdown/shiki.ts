import {
	transformerMetaHighlight,
	transformerNotationDiff,
	transformerNotationErrorLevel,
	transformerNotationFocus,
	transformerNotationHighlight,
	transformerNotationWordHighlight,
} from "@shikijs/transformers";
import type { AstroUserConfig } from "astro";
import type { ShikiTransformer } from "shiki";
import type { Plugin } from "vite";
import slackDark from "shiki/themes/slack-dark.mjs";

type ShikiConfig = NonNullable<NonNullable<AstroUserConfig["markdown"]>["shikiConfig"]>;

// Slack Dark, with its background swapped for the site's forest-950.
const theme = JSON.parse(JSON.stringify(slackDark).replaceAll("#222222", "#021217"));

// Every color in the theme, numbered: token classes are `t0`, `t1`, ….
const themeColors = [
	...new Set(
		[...JSON.stringify(theme).matchAll(/#[0-9a-f]{3,8}\b/gi)].map((m) => m[0].toLowerCase()),
	),
];

/**
 * Shiki writes `style="color:#…"` on every token, about a third of a post's HTML. This swaps each
 * token color for a short class (`t3`); the matching rules come from `virtual:shiki-colors.css`.
 */
const tokenColorClasses: ShikiTransformer = {
	name: "token-color-classes",
	span(node) {
		const style = node.properties.style;
		if (typeof style !== "string") return;
		const color = /^color:(#[0-9a-f]{3,8})$/i.exec(style)?.[1]?.toLowerCase();
		const index = color ? themeColors.indexOf(color) : -1;
		if (index === -1) return;
		delete node.properties.style;
		this.addClassToHast(node, `t${index}`);
	},
};

/** Vite plugin serving the CSS for {@link tokenColorClasses}. */
export function shikiColorsCss(): Plugin {
	const id = "virtual:shiki-colors.css";
	return {
		name: "shiki-colors-css",
		resolveId: (source) => (source === id ? `\0${id}` : undefined),
		load: (resolved) =>
			resolved === `\0${id}`
				? themeColors.map((c, i) => `.astro-code .t${i}{color:${c}}`).join("\n")
				: undefined,
	};
}

export const shikiConfig: ShikiConfig = {
	theme,
	transformers: [
		transformerNotationDiff(),
		transformerNotationHighlight(),
		transformerNotationFocus(),
		transformerNotationErrorLevel(),
		transformerMetaHighlight(),
		transformerNotationWordHighlight(),
		tokenColorClasses,
	],
};
