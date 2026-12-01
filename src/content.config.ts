/**
 * Content collections: the site's editable content, kept out of the page code.
 * Services, FAQs and testimonials are written once here and reused on every page
 * that needs them (homepage, service pages, FAQ page, footer).
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { faqTopics } from './config/site';

/** One Markdown file per service. The body becomes the service page (Phase 3). */
const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    /** One short sentence for cards and the footer. */
    summary: z.string(),
    /** Display order, lowest first. */
    order: z.number(),
    /** FAQ topics to show as related questions on this service's page. */
    faqTopics: z.array(z.enum(faqTopics)).default([]),
    /** id of a related guide (file name in src/content/guides, without .md). */
    guide: z.string().optional(),
    /** Photo for this page: describe it (alt text) and what to shoot. File: src/assets/images/services/<id>.jpg */
    photoAlt: z.string(),
    photoIdea: z.string(),
  }),
});

/** Guides and articles (Resources). The body is the article. */
const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    order: z.number(),
    /** Date the facts were last checked against official sources (YYYY-MM-DD). */
    checked: z.string().optional(),
    /** Header photo: describe it (alt text) and what to shoot. File: src/assets/images/guides/<id>.jpg */
    photoAlt: z.string(),
    photoIdea: z.string(),
  }),
});

/**
 * Frequently asked questions.
 * `featured` questions appear on the homepage; all appear on the FAQ page.
 * `checked` records when lending figures were last verified against official sources.
 */
const faqs = defineCollection({
  loader: file('src/content/faqs.json'),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    topic: z.enum(faqTopics),
    checked: z.string().optional(),
  }),
});

/**
 * Client reviews. Must be genuine and used with the client's permission.
 * `permission: true` is required, so a review cannot be added without confirming it.
 * While this list is empty, the testimonials section hides itself.
 */
const testimonials = defineCollection({
  loader: file('src/content/testimonials.json'),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    location: z.string().optional(),
    permission: z.literal(true),
  }),
});

export const collections = { services, guides, faqs, testimonials };
