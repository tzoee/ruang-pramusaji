import { defineCollection, z } from 'astro:content';

const pendahuluanCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().optional(),
  }),
});

const pengenalanCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().optional(),
  }),
});

export const collections = {
  pendahuluan: pendahuluanCollection,
  pengenalan: pengenalanCollection,
};
