import { apiFetch } from './client.js';

// ---- Customer endpoints ----

export const createOrder = (body) =>
  apiFetch('/orders', { method: 'POST', auth: true, body });

export const getOrder = (id) =>
  apiFetch(`/orders/${encodeURIComponent(id)}`, { auth: true });

export const listMyOrders = async () => {
  const { orders } = await apiFetch('/orders', { auth: true });
  return orders || [];
};

export const cancelOrder = (id, reason) =>
  apiFetch(`/orders/${encodeURIComponent(id)}/cancel`, {
    method: 'POST',
    auth: true,
    body: { reason },
  });

// ---- Pure helpers (no network) ----

const STATUS_NOTES = {
  confirmed: 'Order confirmed and being prepared',
  processing: 'Order is being processed',
  packed: 'Order has been packed and ready for shipment',
  shipped: 'Order has been shipped',
  out_for_delivery: 'Order is out for delivery',
  delivered: 'Order has been delivered',
  cancelled: 'Order has been cancelled',
  refunded: 'Order has been refunded',
};

export const getStatusNote = (status) => STATUS_NOTES[status] || 'Status updated';

/**
 * Local statistics computed over the current user's order list. Cheap enough
 * to recompute every render — kept here so the UI doesn't grow its own copy.
 */
export const computeOrderStatistics = (orders) => {
  if (!orders.length) {
    return { totalOrders: 0, totalSpent: 0, averageOrderValue: 0, statusBreakdown: {}, recentOrders: [] };
  }
  const totalSpent = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
  return {
    totalOrders: orders.length,
    totalSpent,
    averageOrderValue: totalSpent / orders.length,
    statusBreakdown: orders.reduce((m, o) => {
      m[o.status] = (m[o.status] || 0) + 1;
      return m;
    }, {}),
    recentOrders: orders.slice(0, 5),
  };
};
