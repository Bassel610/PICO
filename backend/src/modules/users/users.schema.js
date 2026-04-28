import { z } from 'zod';

/**
 * Patch schema for a user updating their own profile. Server-managed fields
 * (uid, email, createdAt, isAdmin, disabled) are explicitly excluded — we
 * `.strict()` to reject extras.
 */
export const updateProfileSchema = {
  body: z
    .object({
      firstName: z.string().trim().min(1).max(80).optional(),
      lastName: z.string().trim().min(1).max(80).optional(),
      phone: z.string().trim().max(40).optional(),
      address: z.string().trim().max(200).optional(),
      city: z.string().trim().max(80).optional(),
      state: z.string().trim().max(80).optional(),
      zipCode: z.string().trim().max(20).optional(),
      country: z.string().trim().max(80).optional(),
      avatar: z.string().url().optional(),
      preferences: z
        .object({
          newsletter: z.boolean().optional(),
          notifications: z.boolean().optional(),
          theme: z.enum(['light', 'dark']).optional(),
        })
        .optional(),
    })
    .strict(),
};
