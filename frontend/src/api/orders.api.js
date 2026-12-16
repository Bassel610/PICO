// Orders are kept in this browser (see orderHistory in the store).
export const createOrder = async (payload) => ({
  ...payload,
  id: `ORD-${Date.now()}`,
  status: 'confirmed',
  createdAt: new Date().toISOString(),
});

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
