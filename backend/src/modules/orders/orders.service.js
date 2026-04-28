import { ordersRepository } from './orders.repository.js';
import { ConflictError, ForbiddenError, NotFoundError } from '../../core/errors.js';

const TERMINAL_STATUSES = new Set(['shipped', 'delivered', 'refunded']);

const newOrderId = () =>
  `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 11).toUpperCase()}`;

const newTrackingNumber = () =>
  `TRK${Math.random().toString(36).slice(2, 14).toUpperCase()}`;

const estimatedDelivery = (shippingMethod = 'standard') => {
  const days = shippingMethod === 'overnight' ? 1 : shippingMethod === 'express' ? 3 : 7;
  return new Date(Date.now() + days * 86_400_000).toISOString();
};

export const ordersService = {
  async listForUser(uid) {
    return ordersRepository.findForUser(uid);
  },

  async getById(uid, id, { isAdmin = false } = {}) {
    const order = await ordersRepository.findById(id);
    if (!order) throw new NotFoundError('Order not found');
    if (order.userId !== uid && !isAdmin) throw new ForbiddenError();
    return order;
  },

  async create(uid, payload) {
    const id = newOrderId();
    const order = {
      userId: uid,
      items: payload.items,
      shipping: payload.shipping,
      payment: {
        cardLast4: payload.payment?.cardLast4 || '',
        cardType: payload.payment?.cardType || '',
        billingAddress: payload.payment?.billingAddress ?? null,
      },
      subtotal: payload.subtotal,
      tax: payload.tax,
      total: payload.total,
      status: 'confirmed',
      trackingNumber: newTrackingNumber(),
      estimatedDelivery: estimatedDelivery(payload.shipping?.shippingMethod),
    };
    return ordersRepository.create(id, order);
  },

  async cancelOwn(uid, id, reason) {
    const order = await ordersRepository.findById(id);
    if (!order) throw new NotFoundError('Order not found');
    if (order.userId !== uid) throw new ForbiddenError();
    if (TERMINAL_STATUSES.has(order.status)) {
      throw new ConflictError(`Cannot cancel order in status "${order.status}"`);
    }
    await ordersRepository.patchStatus(id, 'cancelled', { cancellationReason: reason });
  },

  // ---- Admin operations ----

  async adminList(filters) {
    return ordersRepository.listAll(filters);
  },

  async adminUpdateStatus(id, patch) {
    const order = await ordersRepository.findById(id);
    if (!order) throw new NotFoundError('Order not found');
    const { status, ...extra } = patch;
    await ordersRepository.patchStatus(id, status, extra);
    return ordersRepository.findById(id);
  },
};
