import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SECTION_IDS } from './lib/sections';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    // One-sentence dek. Optional for poems, which show their first line instead.
    description: z.string().default(''),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Which of the three sections this piece lives in. Topics go in `tags`.
    section: z.enum(SECTION_IDS),
    tags: z.array(z.string()).default([]),
    // essay / op-ed / note use the article layout; story and poem get quieter reading layouts.
    kind: z.enum(['essay', 'op-ed', 'note', 'story', 'poem']).default('essay'),
    // Pin to the Featured slot on the home page. The newest featured piece wins.
    featured: z.boolean().default(false),
    // Optional handwritten aside shown under the piece, e.g. "written on the train home".
    note: z.string().optional(),
    // Published as a title card with a "coming soon" page until the piece is written.
    soon: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
