import { z } from 'zod';

const slug = z
  .string()
  .trim()
  .min(2)
  .max(60)
  .regex(/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/, 'Slug must be lowercase, hyphen-separated');

const categoryBase = z
  .object({
    name: z.string().trim().min(1).max(80),
    slug,
    label: z.string().trim().max(120).optional(),
    description: z.string().trim().max(500).optional(),
    image: z.string().url().optional(),
    order: z.number().int().min(0).default(0),
  })
  .strict();

export const createCategorySchema = { body: categoryBase };
export const updateCategorySchema = {
  body: categoryBase.partial(),
  params: z.object({ id: z.string().trim().min(1) }),
};
export const categoryIdParamSchema = { params: z.object({ id: z.string().trim().min(1) }) };
