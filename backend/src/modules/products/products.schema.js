import { z } from 'zod';

export const listQuerySchema = {
  query: z.object({
    category: z.string().trim().optional(),
    limit: z.coerce.number().int().min(1).max(200).default(100),
    cursor: z.string().optional(),
  }),
};

export const searchQuerySchema = {
  query: z.object({
    q: z.string().trim().min(1).max(120),
    limit: z.coerce.number().int().min(1).max(100).default(50),
  }),
};

export const productIdParamSchema = {
  params: z.object({ id: z.string().trim().min(1) }),
};

const productBase = z
  .object({
    name: z.string().trim().min(1).max(200),
    category: z.string().trim().min(1).max(80),
    price: z.number().nonnegative(),
    originalPrice: z.number().nonnegative().optional(),
    image: z.string().url(),
    images: z.array(z.string().url()).max(20).optional(),
    rating: z.number().min(0).max(5).optional(),
    reviews: z.number().int().nonnegative().optional(),
    description: z.string().max(5000).optional(),
    inStock: z.boolean().default(true),
    stockQuantity: z.number().int().nonnegative().default(0),
    weight: z.string().max(80).optional(),
    origin: z.string().max(120).optional(),
    nutritionFacts: z.record(z.union([z.string(), z.number()])).optional(),
    tags: z.array(z.string().max(40)).max(20).optional(),
  })
  .strict();

export const createProductSchema = { body: productBase };

export const updateProductSchema = { body: productBase.partial(), params: productIdParamSchema.params };
