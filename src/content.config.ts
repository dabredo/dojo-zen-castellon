import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(['es', 'ca']),
    translationKey: z.string().optional(),
    author: z.string().default('Dojo Zen Castelló'),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    heroImageWidth: z.number().optional(),
    heroImageHeight: z.number().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
