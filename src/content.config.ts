import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
	// Each post is a folder: `src/content/blog/<slug>/index.mdx` plus its images and components.
	// Drafts live in git-ignored `.draft-<slug>/` folders and only show up in `astro dev`.
	loader: glob({
		base: "./src/content/blog",
		pattern: import.meta.env.DEV ? ["*/index.mdx", ".draft-*/index.{md,mdx}"] : "*/index.mdx",
		generateId: ({ entry }) => entry.split("/")[0]!.replace(/^\./, ""),
	}),
	schema: z.object({
		title: z.string(),
		// Date-only strings parse as UTC midnight. Format in UTC so local offsets don't shift the day.
		date: z.coerce.date(),
		description: z.string(),
	}),
});

export const collections = { blog };
