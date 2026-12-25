import rss from '@astrojs/rss';
import { CATEGORIES, SITE_TITLE } from '../../../consts';
import { getPosts, url } from '../../../utils';

export function getStaticPaths() {
	return Object.keys(CATEGORIES).map((category) => ({ params: { category } }));
}

export async function GET(context) {
	const { category } = context.params;
	const posts = (await getPosts()).filter((p) => p.data.category === category);
	return rss({
		title: `${SITE_TITLE}: ${CATEGORIES[category].label}`,
		description: CATEGORIES[category].description,
		site: new URL(url("/"), context.site).href,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: url(`/blog/${post.id}/`),
		})),
	});
}
