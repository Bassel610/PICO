import { z } from 'zod';

export const paginationSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().optional(),
});

/**
 * @typedef {{ limit: number, cursor?: string }} PaginationInput
 * @typedef {{ items: any[], nextCursor: string | null, total?: number }} PaginatedResult
 */

export const buildPage = (items, limit) => ({
  items: items.slice(0, limit),
  nextCursor: items.length > limit ? items[limit - 1]?.id ?? null : null,
});
