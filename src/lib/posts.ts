import { getCollection } from "astro:content";

export async function getPosts() {
	const posts = await getCollection("blog");
	return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export type Post = Awaited<ReturnType<typeof getPosts>>[number];

export function formatPostDate(date: Date) {
	return Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(date);
}

export function isoDate(date: Date) {
	return date.toISOString().slice(0, 10);
}
