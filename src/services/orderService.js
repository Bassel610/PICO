import { apiFetch } from './httpClient.js';

export class OrderService {
  static async createOrder(orderData) {
    return apiFetch('/orders', { method: 'POST', auth: true, body: orderData });
  }

  static async getOrder(orderId) {
    return apiFetch(`/orders/${encodeURIComponent(orderId)}`, { auth: true });
  }

  static async getUserOrders() {
    const { orders } = await apiFetch('/orders', { auth: true });
    return orders || [];
  }

  static async cancelOrder(orderId, reason) {
    return apiFetch(`/orders/${encodeURIComponent(orderId)}/cancel`, {
      method: 'POST',
      auth: true,
      body: { reason },
    });
  }

  // Local-only helpers kept for UI tracking display
  static getStatusNote(status) {
    const notes = {
      confirmed: 'Order confirmed and being prepared',
      processing: 'Order is being processed',
      packed: 'Order has been packed and ready for shipment',
      shipped: 'Order has been shipped',
      out_for_delivery: 'Order is out for delivery',
      delivered: 'Order has been delivered',
      cancelled: 'Order has been cancelled',
      refunded: 'Order has been refunded',
    };
    return notes[status] || 'Status updated';
  }

  static async getOrderStatistics() {
    const orders = await this.getUserOrders();
    return {
      totalOrders: orders.length,
      totalSpent: orders.reduce((s, o) => s + (o.total || 0), 0),
      averageOrderValue:
        orders.length ? orders.reduce((s, o) => s + (o.total || 0), 0) / orders.length : 0,
      statusBreakdown: orders.reduce((m, o) => {
        m[o.status] = (m[o.status] || 0) + 1;
        return m;
      }, {}),
      recentOrders: orders.slice(0, 5),
    };
  }
}

export default OrderService;
