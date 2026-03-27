import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/products'
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string().min(1, 'Slug is required'),
    description: z.string(),

    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),

    verdict: z.enum(['Works', 'Testing', 'Archived']).default('Works'),

    pubDate: z.coerce.date().optional(),

    featured: z.boolean().optional(),
    homepageSpotlight: z.boolean().optional(),
    homepagePriority: z.number().optional(),

    badge: z.string().optional(),
    tagline: z.string().optional(),

    price: z.string().optional(),
    weight: z.string().optional(),
    format: z.enum(['Whole Bean', 'Ground']).optional(),
    roastLevel: z.enum(['Light', 'Medium', 'Dark']).optional(),

    flavorProfile: z.array(z.string()).optional(),
    bestFor: z.array(z.string()).optional(),
    brewMethods: z.array(z.string()).optional(),

    origin: z.string().optional(),
    caffeineLevel: z.string().optional(),
    useCase: z.string().optional(),

    subscriptionEligible: z.boolean().optional(),

    shopLink: z.string().url().optional(),

    affiliateLinks: z.array(
      z.object({
        label: z.string(),
        url: z.string().url(),
      })
    ).optional(),

    faq: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ).optional(),
  }),
});

export const collections = {
  products,
};