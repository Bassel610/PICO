import { z } from 'zod';

export const ORDER_STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];

const orderItemSchema = z.object({
  id: z.union([z.string(), z.number()]),
  name: z.string().max(200),
  price: z.number().nonnegative(),
  quantity: z.number().int().positive(),
  image: z.string().optional(),
  category: z.string().optional(),
});

const shippingSchema = z.object({
  firstName: z.string().max(80).optional(),
  lastName: z.string().max(80).optional(),
  email: z.string().email().optional(),
  phone: z.string().max(40).optional(),
  address: z.string().max(200).optional(),
  city: z.string().max(80).optional(),
  state: z.string().max(80).optional(),
  zipCode: z.string().max(20).optional(),
  country: z.string().max(80).optional(),
  shippingMethod: z.enum(['standard', 'express', 'overnight']).default('standard'),
}).passthrough();

const paymentSchema = z.object({
  cardLast4: z.string().max(8).optional(),
  cardType: z.string().max(40).optional(),
  billingAddress: z.unknown().optional(),
}).passthrough();

export const createOrderSchema = {
  body: z
    .object({
      items: z.array(orderItemSchema).min(1),
      shipping: shippingSchema,
      payment: paymentSchema.optional(),
      subtotal: z.coerce.number().nonnegative().default(0),
      tax: z.coerce.number().nonnegative().default(0),
      total: z.coerce.number().nonnegative().default(0),
    })
    .strict(),
};

export const orderIdParamSchema = { params: z.object({ id: z.string().trim().min(1).max(120) }) };

export const cancelOrderSchema = {
  params: orderIdParamSchema.params,
  body: z.object({ reason: z.string().max(500).optional().default('') }).strict(),
};

export const adminListOrdersSchema = {
  query: z.object({
    status: z.enum(ORDER_STATUSES).optional(),
    userId: z.string().optional(),
    limit: z.coerce.number().int().min(1).max(200).default(100),
    cursor: z.string().optional(),
  }),
};

export const adminUpdateOrderStatusSchema = {
  params: orderIdParamSchema.params,
  body: z
    .object({
      status: z.enum(ORDER_STATUSES),
      trackingNumber: z.string().max(80).optional(),
      cancellationReason: z.string().max(500).optional(),
    })
    .strict(),
};
