// Order management service

export class OrderService {
  static ORDERS_STORAGE_KEY = 'picoOrders';
  static orders = []; // In-memory storage for demo

  // Load orders from localStorage
  static loadOrders() {
    try {
      const ordersData = localStorage.getItem(this.ORDERS_STORAGE_KEY);
      if (ordersData) {
        this.orders = JSON.parse(ordersData);
      }
      return this.orders;
    } catch (error) {
      console.warn('Failed to load orders from localStorage:', error);
      return [];
    }
  }

  // Save orders to localStorage
  static saveOrders() {
    try {
      localStorage.setItem(this.ORDERS_STORAGE_KEY, JSON.stringify(this.orders));
    } catch (error) {
      console.warn('Failed to save orders to localStorage:', error);
    }
  }

  // Initialize orders on service load
  static {
    this.loadOrders();
  }

  static async createOrder(orderData) {
    const order = {
      id: this.generateOrderId(),
      ...orderData,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      trackingNumber: this.generateTrackingNumber(),
      estimatedDelivery: this.calculateDeliveryDate(orderData.shipping?.shippingMethod),
    };

    this.orders.push(order);
    this.saveOrders(); // Save to localStorage
    
    // Simulate API call delay
    await this.delay(500);
    
    return order;
  }

  static async getOrder(orderId) {
    await this.delay(300);
    return this.orders.find(order => order.id === orderId);
  }

  static async getUserOrders(userId) {
    await this.delay(500);
    return this.orders.filter(order => order.userId === userId);
  }

  static async updateOrderStatus(orderId, status) {
    await this.delay(300);
    
    const order = this.orders.find(order => order.id === orderId);
    if (order) {
      order.status = status;
      order.updatedAt = new Date().toISOString();
      
      // Add status history
      if (!order.statusHistory) {
        order.statusHistory = [];
      }
      
      order.statusHistory.push({
        status,
        timestamp: new Date().toISOString(),
        note: this.getStatusNote(status),
      });

      this.saveOrders(); // Save to localStorage
    }
    
    return order;
  }

  static async trackOrder(trackingNumber) {
    await this.delay(400);
    
    const order = this.orders.find(order => order.trackingNumber === trackingNumber);
    if (!order) {
      throw new Error('Order not found');
    }

    return {
      order,
      trackingEvents: this.generateTrackingEvents(order),
    };
  }

  static generateOrderId() {
    return `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
  }

  static generateTrackingNumber() {
    return `TRK${Math.random().toString(36).substring(2, 14).toUpperCase()}`;
  }

  static calculateDeliveryDate(shippingMethod = 'standard') {
    const now = new Date();
    let days;
    
    switch (shippingMethod) {
      case 'overnight':
        days = 1;
        break;
      case 'express':
        days = 3;
        break;
      case 'standard':
      default:
        days = 7;
        break;
    }
    
    return new Date(now.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
  }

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

  static generateTrackingEvents(order) {
    const events = [
      {
        status: 'confirmed',
        timestamp: order.createdAt,
        location: 'Pico Fulfillment Center',
        description: 'Order confirmed and received',
      },
    ];

    // Add more events based on order age
    const orderAge = Date.now() - new Date(order.createdAt).getTime();
    const hoursOld = orderAge / (1000 * 60 * 60);

    if (hoursOld > 2) {
      events.push({
        status: 'processing',
        timestamp: new Date(new Date(order.createdAt).getTime() + 2 * 60 * 60 * 1000).toISOString(),
        location: 'Pico Fulfillment Center',
        description: 'Order is being prepared',
      });
    }

    if (hoursOld > 24) {
      events.push({
        status: 'packed',
        timestamp: new Date(new Date(order.createdAt).getTime() + 24 * 60 * 60 * 1000).toISOString(),
        location: 'Pico Fulfillment Center',
        description: 'Order packed and ready for pickup',
      });
    }

    if (hoursOld > 48) {
      events.push({
        status: 'shipped',
        timestamp: new Date(new Date(order.createdAt).getTime() + 48 * 60 * 60 * 1000).toISOString(),
        location: 'Distribution Center',
        description: 'Order shipped via carrier',
      });
    }

    return events.reverse(); // Most recent first
  }

  static async cancelOrder(orderId, reason) {
    await this.delay(500);
    
    const order = this.orders.find(order => order.id === orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    if (['shipped', 'delivered'].includes(order.status)) {
      throw new Error('Cannot cancel order that has already been shipped');
    }

    order.status = 'cancelled';
    order.cancellationReason = reason;
    order.updatedAt = new Date().toISOString();

    this.saveOrders(); // Save to localStorage

    return order;
  }

  static async requestRefund(orderId, items, reason) {
    await this.delay(800);
    
    const order = this.orders.find(order => order.id === orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    const refund = {
      id: `REF-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      orderId,
      items,
      reason,
      amount: this.calculateRefundAmount(order, items),
      status: 'pending',
      createdAt: new Date().toISOString(),
      estimatedProcessingTime: '3-5 business days',
    };

    // Add refund to order
    if (!order.refunds) {
      order.refunds = [];
    }
    order.refunds.push(refund);

    this.saveOrders(); // Save to localStorage

    return refund;
  }

  static calculateRefundAmount(order, items) {
    // Calculate refund amount based on items
    let refundAmount = 0;
    
    items.forEach(item => {
      const orderItem = order.cart.find(cartItem => cartItem.id === item.id);
      if (orderItem) {
        refundAmount += orderItem.price * item.quantity;
      }
    });

    return refundAmount;
  }

  static async getOrderStatistics(userId) {
    await this.delay(400);
    
    const userOrders = this.orders.filter(order => order.userId === userId);
    
    return {
      totalOrders: userOrders.length,
      totalSpent: userOrders.reduce((sum, order) => sum + order.total, 0),
      averageOrderValue: userOrders.length > 0 
        ? userOrders.reduce((sum, order) => sum + order.total, 0) / userOrders.length 
        : 0,
      statusBreakdown: this.getStatusBreakdown(userOrders),
      recentOrders: userOrders
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
    };
  }

  static getStatusBreakdown(orders) {
    const breakdown = {};
    
    orders.forEach(order => {
      breakdown[order.status] = (breakdown[order.status] || 0) + 1;
    });

    return breakdown;
  }

  static delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Email notification simulation
  static async sendOrderConfirmation(order) {
    if (import.meta.env.DEV) {
      console.log(`📧 Order confirmation email sent for order ${order.id}`);
    }
    return true;
  }

  static async sendShippingNotification(order) {
    if (import.meta.env.DEV) {
      console.log(`📧 Shipping notification sent for order ${order.id}`);
    }
    return true;
  }

  static async sendDeliveryNotification(order) {
    if (import.meta.env.DEV) {
      console.log(`📧 Delivery notification sent for order ${order.id}`);
    }
    return true;
  }
}

export default OrderService;
