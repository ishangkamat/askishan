import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // "essay" for regular articles, "op-ed" for opinion pieces
    kind: z.enum(['essay', 'op-ed', 'note']).default('essay'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
