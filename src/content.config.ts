import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: ['**/*.{md,mdx}', '!**/_*'] }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().optional(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			// what kind of piece this is; shows as the coloured tag and the filter chip
			type: z.enum(['note', 'poem', 'shayri']).default('note'),
			// shayri only: English meaning shown under the "Meaning" button
			meaning: z.string().optional(),
			// draft: true keeps a piece off the site (it stays in the folder, unpublished)
			draft: z.boolean().default(false),
			// featured: true pins the piece on the homepage as "Start here"
			featured: z.boolean().default(false),
		}),
});

export const collections = { blog };
