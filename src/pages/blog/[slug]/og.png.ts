import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";
import type { APIRoute, GetStaticPaths } from "astro";
import satori from "satori";
import { formatPostDate, getPosts, type Post } from "../../../lib/posts";

// Written to `dist/blog/<slug>/og.png` at build time. No server involved.
export const getStaticPaths = (async () => {
	const posts = await getPosts();
	return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

const forest = { 400: "#94b5b8", 600: "#48676a", 900: "#0f2429" };

// Satori can't read woff2 or variable fonts, so it gets Fontsource's static woff files.
const interFile = (weight: number) =>
	readFile(createRequire(import.meta.url).resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`));
const fonts = Promise.all([interFile(700), interFile(400)]);

// Satori takes React-element-shaped objects, so no JSX runtime is needed.
const h = (type: string, style: Record<string, unknown>, children: unknown) => ({ type, props: { style, children } });

function card(post: Post) {
	return h(
		"div",
		{
			width: "400px",
			height: "210px",
			// Satori defaults to content-box, which would push the padding outside the canvas.
			boxSizing: "border-box",
			padding: "1.5rem 1rem",
			background: forest[900],
			display: "flex",
			justifyContent: "flex-end",
			flexDirection: "column",
			fontFamily: "inter",
		},
		[
			h("div", { display: "flex", flexDirection: "column", marginBottom: "1rem" }, [
				h(
					"h1",
					{
						color: "#ff6900",
						fontSize: "1.3rem",
						fontWeight: 700,
						margin: 0,
						textWrap: "balance",
						lineHeight: "1.1",
						marginBottom: "0.2rem",
					},
					post.data.title,
				),
				h("div", { borderTop: `1.5px solid ${forest[600]}`, width: "100%" }, []),
				h("time", { color: forest[600], lineHeight: "24px" }, formatPostDate(post.data.date)),
			]),
			h("p", { color: forest[400], margin: 0, textWrap: "balance" }, post.data.description),
		],
	);
}

export const GET: APIRoute = async ({ props }) => {
	const [bold, regular] = await fonts;
	// Lay out at 400×210 like the old design, then rasterize at 3× for a 1200×630 image.
	const svg = await satori(card(props.post as Post) as never, {
		width: 400,
		height: 210,
		fonts: [
			{ data: bold, name: "inter", weight: 700, style: "normal" },
			{ data: regular, name: "inter", weight: 400, style: "normal" },
		],
	});
	// Satori already turned text into paths, so skip resvg's slow system font scan.
	const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 }, font: { loadSystemFonts: false } }).render().asPng();
	return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
