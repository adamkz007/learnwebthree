import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    cluster: z.enum([
      'crypto',
      'distributed',
      'chain',
      'consensus',
      'ethereum',
      'contracts',
      'scaling',
      'apps',
      'infra',
      'meta',
    ]),
    status: z.enum(['seedling', 'budding', 'evergreen']).default('seedling'),
    widget: z.string().optional(),
  }),
});

export const collections = { notes };
