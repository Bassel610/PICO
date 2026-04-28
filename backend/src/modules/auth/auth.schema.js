import { z } from 'zod';

export const registerProfileSchema = {
  body: z.object({
    firstName: z.string().trim().min(1).max(80),
    lastName: z.string().trim().min(1).max(80),
    phone: z.string().trim().max(40).optional().default(''),
  }),
};
