// src/content.config.ts - Astro Content Layer API 設定（.md / .mdx 両対応）
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    categorySlug: z.string().default('general'),
    categoryColor: z.enum(['primary', 'secondary', 'success', 'warning']).default('primary'),
    tags: z.array(z.string()).default([]),
    readTime: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    ogImage: z.string().optional(),
    isPr: z.boolean().default(true),
    author: z.string().optional(),
  }),
});

export const collections = { articles };
