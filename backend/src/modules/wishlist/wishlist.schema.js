import { z } from 'zod';

export const productIdParamSchema = {
  params: z.object({ productId: z.string().trim().min(1).max(120) }),
};

export const addToWishlistSchema = {
  body: z
    .object({
      productId: z.string().trim().min(1).max(120),
      name: z.string().max(200).optional(),
      price: z.number().nonnegative().optional(),
      originalPrice: z.number().nonnegative().optional(),
      image: z.string().url().optional(),
      category: z.string().max(80).optional(),
      rating: z.number().min(0).max(5).optional(),
    })
    .strict(),
};
