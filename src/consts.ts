// Place global data in this file.

export const SITE_TITLE = "Svante's README";
export const SITE_DESCRIPTION = "Svante Aretun's blog about life, grad school at UC San Diego, and tech.";
export const AUTHOR = 'Svante Aretun';
export const GITHUB_URL = 'https://github.com/svante92';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/svante-aretun-7b1bba2a4/';

// The blog's top-level categories. Every post must pick one of these keys.
export const CATEGORIES = {
	life: { label: 'Life', description: 'Everyday life and whatever else is on my mind.' },
	'grad-school': { label: 'Grad School', description: 'Research, classes, and life as a grad student.' },
	tech: { label: 'Tech', description: 'Topics in tech that interest me, plus the projects I\'m building.' },
} as const;

export type Category = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as [Category, ...Category[]];
