import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * PepPedia - peptide knowledge base (article collection)
 * All copy stays in laboratory / analytical / procurement framing; no efficacy, dosing or human-use claims.
 */
const peppedia = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/peppedia' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Optional SERP-only variants: keep the visible H1 / lead untouched. */
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    category: z.enum(['fundamentals', 'analytics', 'handling', 'sourcing', 'chemistry']),
    tags: z.array(z.string()).default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    readingMinutes: z.number().default(6),
    featured: z.boolean().default(false),
    relatedPeptides: z.array(z.string()).default([]),
    /** Named authorship and review, shown as a byline and emitted as Person schema. */
    author: z.string().default('Zhai Yunqian'),
    reviewer: z.string().default('Zhang Qi'),
    authorRole: z.string().default('Technical Editor, Peptide Chemistry'),
    reviewerRole: z.string().default('Reviewer, Analytical Chemistry'),
    /** Verifiable sources rendered as a References section. */
    references: z
      .array(z.object({ text: z.string(), url: z.string().optional() }))
      .default([]),
    /** Named authorship and review, shown as a byline and emitted as Person schema. */
    author: z.string().default('Zhai Yunqian'),
    reviewer: z.string().default('Zhang Qi'),
    authorRole: z.string().default('Technical Editor, Peptide Chemistry'),
    reviewerRole: z.string().default('Reviewer, Analytical Chemistry'),
    /** Verifiable sources rendered as a References section. */
    references: z
      .array(z.object({ text: z.string(), url: z.string().optional() }))
      .default([]),
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
  }),
});

export const collections = { peppedia };
