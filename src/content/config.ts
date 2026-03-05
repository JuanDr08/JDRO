import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'data',
  schema: z.object({
    id: z.string(),
    title: z.record(z.string()),
    description: z.record(z.string()),
    result: z.record(z.string()),
    tech: z.array(z.string()),
    image: z.string().optional(),
    url: z.string().optional(),
    isPrivate: z.boolean().default(false),
  }),
});

const experience = defineCollection({
  type: 'data',
  schema: z.object({
    id: z.string(),
    role: z.record(z.string()),
    company: z.string(),
    period: z.record(z.string()),
    description: z.record(z.string()),
    highlights: z.array(z.record(z.string())),
    tech: z.array(z.string()),
  }),
});

export const collections = { projects, experience };
