import {
	transformerMetaHighlight,
	transformerNotationDiff,
	transformerNotationErrorLevel,
	transformerNotationFocus,
	transformerNotationHighlight,
	transformerNotationWordHighlight,
} from "@shikijs/transformers";
import type { AstroUserConfig } from "astro";
import slackDark from "shiki/themes/slack-dark.mjs";

type ShikiConfig = NonNullable<NonNullable<AstroUserConfig["markdown"]>["shikiConfig"]>;

// Slack Dark, with its background swapped for the site's forest-950.
const theme = JSON.parse(JSON.stringify(slackDark).replaceAll("#222222", "#021217"));

export const shikiConfig: ShikiConfig = {
	theme,
	transformers: [
		transformerNotationDiff(),
		transformerNotationHighlight(),
		transformerNotationFocus(),
		transformerNotationErrorLevel(),
		transformerMetaHighlight(),
		transformerNotationWordHighlight(),
	],
};
