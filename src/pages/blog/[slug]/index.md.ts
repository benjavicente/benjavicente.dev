import { readFile } from "node:fs/promises";
import type { APIRoute, GetStaticPaths, ImageMetadata } from "astro";
import { getPosts, type Post } from "../../../lib/posts";

// Each post's source, as written, at `/blog/<slug>/index.md` (the URL the Next.js site had).
export const getStaticPaths = (async () => {
	const posts = await getPosts();
	return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

// Images next to the posts. The build gives them hashed URLs, so relative links are rewritten.
const images = import.meta.glob<ImageMetadata>("/src/content/blog/*/*.{png,jpg,jpeg,webp,gif,svg}", {
	eager: true,
	import: "default",
});

export const GET: APIRoute<{ post: Post }> = async ({ props: { post }, site }) => {
	const source = await readFile(post.filePath!, "utf-8");
	const body = source.replace(/\]\(\.\/([^)\s]+)\)/g, (link, file: string) => {
		const image = images[`/src/content/blog/${post.id}/${file}`];
		return image ? `](${new URL(image.src, site)})` : link;
	});
	return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
