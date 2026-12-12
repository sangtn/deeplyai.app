import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const apps = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/apps' }),
  schema: z.object({
    id: z.number(),
    order: z.number(),
    name: z.string(),
    title: z.string(),
    description: z.string().max(170),
    tagline: z.string(),
    taglineVi: z.string(),
    // A hand-built page outside /apps/ (e.g. /cartv-support.html). Links go there, and no /apps/<id>/ page is generated.
    page: z.string().optional(),
  }),
});

// Guides (how-tos, fixes, quick answers) and Blog (stories, opinion, original data).
// A post with `app` lives under that app's page: /apps/<app>/guides/<id>/ or /apps/<app>/blog/<id>/.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string().max(170),
    kind: z.enum(['guide', 'blog']),
    app: z.string().optional(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    hashtags: z.array(z.string()).default([]),
    hero: z.string(),
    heroAlt: z.string(),
    // Optional real app footage for the hero; `hero` is then its poster.
    heroVideo: z.string().optional(),
    heroCaption: z.string().optional(),
    readMinutes: z.number(),
    appPitch: z.string().optional(),
    // The seasonal or news hook the post answers, shown as a small label next to Guides/Blog.
    trend: z.string().optional(),
    // Short Q&A shown at the end of the post and sent to search engines as FAQPage data.
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { apps, posts };
