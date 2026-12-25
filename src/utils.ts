import { getCollection } from 'astro:content';

/**
 * Prefix an internal path with the site's base path (e.g. `/svantes-readme`),
 * so links keep working on GitHub Pages and on a custom domain.
 */
export function url(path = '/'): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}/${path.replace(/^\//, '')}`;
}

/** All published posts, newest first. Drafts are included only in dev. */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** URL-safe version of a tag, e.g. "Machine Learning" -> "machine-learning". */
export function slugify(text: string): string {
	return text
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}
