import { defineHastPlugin, defineMdastPlugin } from "satteri";

/** `:::note ... :::` renders as `<aside>`. Other container directives stay plain `<div>`s. */
export const calloutsPlugin = defineMdastPlugin({
	name: "callouts",
	containerDirective(node, ctx) {
		if (node.name === "note") ctx.setField(node, "data", { hName: "aside" });
	},
});

/** Wraps heading content in a link to itself, so every heading can be linked to. */
export const headingAnchorsPlugin = defineHastPlugin({
	name: "heading-anchors",
	element: {
		filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
		visit(node, ctx) {
			const id = node.properties?.id;
			if (typeof id !== "string") return;
			ctx.setProperty(node, "className", ["header-anchor"]);
			ctx.setField(node, "children", [
				{
					type: "element",
					tagName: "a",
					properties: { href: `#${id}`, className: ["decoration-transparent", "hover:underline"] },
					children: [...node.children],
				},
			]);
		},
	},
});
