import { getCollection } from "astro:content";
import { problemPage } from "@/data/pages";

export async function getPosts() {
	const posts = await getCollection("blog");
	return posts
		.map(({ id, data }) => ({ href: `/blog/${id}/`, ...data }))
		.concat(problemPage)
		.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

export type Post = Awaited<ReturnType<typeof getPosts>>[number];
