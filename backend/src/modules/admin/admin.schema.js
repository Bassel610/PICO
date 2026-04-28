import { z } from 'zod';
import { ORDER_STATUSES } from '../orders/orders.schema.js';

export const overviewQuerySchema = {
  query: z.object({
    days: z.coerce.number().int().min(1).max(365).default(30),
  }),
};

export const analyticsQuerySchema = {
  query: z.object({
    days: z.coerce.number().int().min(1).max(365).default(30),
    granularity: z.enum(['day', 'week']).default('day'),
  }),
};

export const listUsersQuerySchema = {
  query: z.object({
    limit: z.coerce.number().int().min(1).max(200).default(50),
    cursor: z.string().optional(),
    search: z.string().trim().min(1).max(120).optional(),
  }),
};

export const updateUserBodySchema = {
  params: z.object({ uid: z.string().min(1).max(128) }),
  body: z
    .object({
      isAdmin: z.boolean().optional(),
      disabled: z.boolean().optional(),
    })
    .strict()
    .refine((b) => b.isAdmin !== undefined || b.disabled !== undefined, {
      message: 'At least one field (isAdmin, disabled) required',
    }),
};

export const listOrdersQuerySchema = {
  query: z.object({
    status: z.enum(ORDER_STATUSES).optional(),
    userId: z.string().optional(),
    limit: z.coerce.number().int().min(1).max(200).default(100),
    cursor: z.string().optional(),
  }),
};

export const updateOrderBodySchema = {
  params: z.object({ id: z.string().min(1).max(120) }),
  body: z
    .object({
      status: z.enum(ORDER_STATUSES),
      trackingNumber: z.string().max(80).optional(),
      cancellationReason: z.string().max(500).optional(),
    })
    .strict(),
};
