import { z } from 'zod';

export const productIdParamSchema = {
  params: z.object({ productId: z.string().trim().min(1).max(120) }),
};

export const addToCartSchema = {
  body: z
    .object({
      productId: z.string().trim().min(1).max(120),
      quantity: z.coerce.number().int().min(1).max(999).default(1),
      name: z.string().max(200).optional(),
      price: z.number().nonnegative().optional(),
      originalPrice: z.number().nonnegative().optional(),
      image: z.string().url().optional(),
      category: z.string().max(80).optional(),
      weight: z.string().max(80).optional(),
      stockQuantity: z.number().int().nonnegative().optional(),
    })
    .strict(),
};

export const updateQuantitySchema = {
  params: productIdParamSchema.params,
  body: z.object({ quantity: z.coerce.number().int().min(0).max(999) }).strict(),
};
