/**
 * Payment Analytics Service
 * Tracks payment history, statistics, and analysis
 */

export class PaymentAnalyticsService {
  static PAYMENT_HISTORY_KEY = 'picoPaymentHistory';
  static PAYMENT_ANALYTICS_KEY = 'picoPaymentAnalytics';

  /**
   * Record a payment transaction
   */
  static recordPayment(paymentData) {
    try {
      const payment = {
        id: this.generatePaymentId(),
        orderId: paymentData.orderId,
        userId: paymentData.userId,
        amount: paymentData.amount,
        subtotal: paymentData.subtotal,
        tax: paymentData.tax,
        shipping: paymentData.shipping,
        method: paymentData.method || 'card',
        status: paymentData.status || 'completed',
        timestamp: Date.now(),
        date: new Date().toISOString(),
        
        // Payment details (non-sensitive)
        cardType: paymentData.cardType,
        cardLast4: paymentData.cardLast4,
        
        // Billing info
        billingAddress: paymentData.billingAddress,
        
        // Items purchased
        items: paymentData.items || [],
        itemCount: paymentData.items?.length || 0,
        
        // Metadata
        currency: 'USD',
        stage: 'completed', // pending, processing, completed, failed, refunded
      };

      // Save to payment history
      this.saveToHistory(payment);
      
      // Update analytics
      this.updateAnalytics(payment);
      
      return payment;
    } catch (error) {
      console.error('Failed to record payment:', error);
      return null;
    }
  }

  /**
   * Save payment to history
   */
  static saveToHistory(payment) {
    try {
      const history = this.getPaymentHistory();
      history.unshift(payment); // Add to beginning
      
      // Keep only last 100 payments
      const trimmedHistory = history.slice(0, 100);
      
      localStorage.setItem(this.PAYMENT_HISTORY_KEY, JSON.stringify(trimmedHistory));
      return true;
    } catch (error) {
      console.error('Failed to save payment history:', error);
      return false;
    }
  }

  /**
   * Get payment history
   */
  static getPaymentHistory(userId = null) {
    try {
      const history = JSON.parse(localStorage.getItem(this.PAYMENT_HISTORY_KEY) || '[]');
      
      if (userId) {
        return history.filter(p => p.userId === userId);
      }
      
      return history;
    } catch (error) {
      console.error('Failed to load payment history:', error);
      return [];
    }
  }

  /**
   * Update payment analytics
   */
  static updateAnalytics(payment) {
    try {
      const analytics = this.getAnalytics();
      
      // Update totals
      analytics.totalPayments += 1;
      analytics.totalAmount += payment.amount;
      analytics.totalTax += payment.tax;
      analytics.totalShipping += payment.shipping;
      
      // Update by method
      if (!analytics.byMethod[payment.method]) {
        analytics.byMethod[payment.method] = {
          count: 0,
          amount: 0
        };
      }
      analytics.byMethod[payment.method].count += 1;
      analytics.byMethod[payment.method].amount += payment.amount;
      
      // Update by status
      if (!analytics.byStatus[payment.status]) {
        analytics.byStatus[payment.status] = {
          count: 0,
          amount: 0
        };
      }
      analytics.byStatus[payment.status].count += 1;
      analytics.byStatus[payment.status].amount += payment.amount;
      
      // Update by card type
      if (payment.cardType) {
        if (!analytics.byCardType[payment.cardType]) {
          analytics.byCardType[payment.cardType] = {
            count: 0,
            amount: 0
          };
        }
        analytics.byCardType[payment.cardType].count += 1;
        analytics.byCardType[payment.cardType].amount += payment.amount;
      }
      
      // Update date ranges
      const today = new Date().toISOString().split('T')[0];
      const thisMonth = today.substring(0, 7);
      const thisYear = today.substring(0, 4);
      
      analytics.byDate[today] = (analytics.byDate[today] || 0) + payment.amount;
      analytics.byMonth[thisMonth] = (analytics.byMonth[thisMonth] || 0) + payment.amount;
      analytics.byYear[thisYear] = (analytics.byYear[thisYear] || 0) + payment.amount;
      
      // Calculate averages
      analytics.averagePayment = analytics.totalAmount / analytics.totalPayments;
      analytics.averageTax = analytics.totalTax / analytics.totalPayments;
      analytics.averageShipping = analytics.totalShipping / analytics.totalPayments;
      
      // Update timestamps
      analytics.lastPaymentDate = payment.date;
      analytics.lastUpdated = new Date().toISOString();
      
      // Save analytics
      localStorage.setItem(this.PAYMENT_ANALYTICS_KEY, JSON.stringify(analytics));
      
      return analytics;
    } catch (error) {
      console.error('Failed to update analytics:', error);
      return null;
    }
  }

  /**
   * Get payment analytics
   */
  static getAnalytics(userId = null) {
    try {
      let analytics = JSON.parse(localStorage.getItem(this.PAYMENT_ANALYTICS_KEY) || 'null');
      
      if (!analytics) {
        analytics = this.initializeAnalytics();
      }
      
      // If userId provided, calculate user-specific analytics
      if (userId) {
        return this.calculateUserAnalytics(userId);
      }
      
      return analytics;
    } catch (error) {
      console.error('Failed to load analytics:', error);
      return this.initializeAnalytics();
    }
  }

  /**
   * Initialize analytics structure
   */
  static initializeAnalytics() {
    return {
      totalPayments: 0,
      totalAmount: 0,
      totalTax: 0,
      totalShipping: 0,
      averagePayment: 0,
      averageTax: 0,
      averageShipping: 0,
      byMethod: {},
      byStatus: {},
      byCardType: {},
      byDate: {},
      byMonth: {},
      byYear: {},
      lastPaymentDate: null,
      lastUpdated: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
  }

  /**
   * Calculate user-specific analytics
   */
  static calculateUserAnalytics(userId) {
    const history = this.getPaymentHistory(userId);
    
    if (history.length === 0) {
      return this.initializeAnalytics();
    }
    
    const analytics = this.initializeAnalytics();
    
    history.forEach(payment => {
      analytics.totalPayments += 1;
      analytics.totalAmount += payment.amount;
      analytics.totalTax += payment.tax;
      analytics.totalShipping += payment.shipping;
      
      // By method
      const method = payment.method;
      if (!analytics.byMethod[method]) {
        analytics.byMethod[method] = { count: 0, amount: 0 };
      }
      analytics.byMethod[method].count += 1;
      analytics.byMethod[method].amount += payment.amount;
      
      // By status
      const status = payment.status;
      if (!analytics.byStatus[status]) {
        analytics.byStatus[status] = { count: 0, amount: 0 };
      }
      analytics.byStatus[status].count += 1;
      analytics.byStatus[status].amount += payment.amount;
      
      // By date
      const date = payment.date.split('T')[0];
      const month = date.substring(0, 7);
      const year = date.substring(0, 4);
      
      analytics.byDate[date] = (analytics.byDate[date] || 0) + payment.amount;
      analytics.byMonth[month] = (analytics.byMonth[month] || 0) + payment.amount;
      analytics.byYear[year] = (analytics.byYear[year] || 0) + payment.amount;
    });
    
    // Calculate averages
    analytics.averagePayment = analytics.totalAmount / analytics.totalPayments;
    analytics.averageTax = analytics.totalTax / analytics.totalPayments;
    analytics.averageShipping = analytics.totalShipping / analytics.totalPayments;
    
    // Set last payment date
    analytics.lastPaymentDate = history[0].date;
    analytics.lastUpdated = new Date().toISOString();
    
    return analytics;
  }

  /**
   * Get payment by ID
   */
  static getPaymentById(paymentId) {
    const history = this.getPaymentHistory();
    return history.find(p => p.id === paymentId);
  }

  /**
   * Get payments by order ID
   */
  static getPaymentsByOrderId(orderId) {
    const history = this.getPaymentHistory();
    return history.filter(p => p.orderId === orderId);
  }

  /**
   * Get payments by date range
   */
  static getPaymentsByDateRange(startDate, endDate) {
    const history = this.getPaymentHistory();
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    
    return history.filter(p => {
      const paymentDate = new Date(p.date).getTime();
      return paymentDate >= start && paymentDate <= end;
    });
  }

  /**
   * Get recent payments
   */
  static getRecentPayments(limit = 10, userId = null) {
    const history = this.getPaymentHistory(userId);
    return history.slice(0, limit);
  }

  /**
   * Update payment status
   */
  static updatePaymentStatus(paymentId, newStatus) {
    try {
      const history = this.getPaymentHistory();
      const paymentIndex = history.findIndex(p => p.id === paymentId);
      
      if (paymentIndex === -1) {
        return false;
      }
      
      history[paymentIndex].status = newStatus;
      history[paymentIndex].stage = newStatus;
      history[paymentIndex].updatedAt = new Date().toISOString();
      
      localStorage.setItem(this.PAYMENT_HISTORY_KEY, JSON.stringify(history));
      
      // Recalculate analytics
      this.recalculateAnalytics();
      
      return true;
    } catch (error) {
      console.error('Failed to update payment status:', error);
      return false;
    }
  }

  /**
   * Recalculate all analytics from scratch
   */
  static recalculateAnalytics() {
    const history = this.getPaymentHistory();
    const analytics = this.initializeAnalytics();
    
    history.forEach(payment => {
      this.updateAnalytics(payment);
    });
    
    return analytics;
  }

  /**
   * Clear payment history
   */
  static clearHistory() {
    try {
      localStorage.removeItem(this.PAYMENT_HISTORY_KEY);
      localStorage.removeItem(this.PAYMENT_ANALYTICS_KEY);
      return true;
    } catch (error) {
      console.error('Failed to clear payment history:', error);
      return false;
    }
  }

  /**
   * Export payment data
   */
  static exportData() {
    return {
      history: this.getPaymentHistory(),
      analytics: this.getAnalytics(),
      exportedAt: new Date().toISOString(),
    };
  }

  /**
   * Generate payment ID
   */
  static generatePaymentId() {
    return `PAY-${Date.now()}-${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
  }

  /**
   * Get spending summary
   */
  static getSpendingSummary(userId = null) {
    const analytics = userId ? this.calculateUserAnalytics(userId) : this.getAnalytics();
    
    return {
      total: analytics.totalAmount,
      average: analytics.averagePayment,
      count: analytics.totalPayments,
      tax: analytics.totalTax,
      shipping: analytics.totalShipping,
      lastPayment: analytics.lastPaymentDate,
      byMethod: analytics.byMethod,
      byMonth: analytics.byMonth,
    };
  }
}

export default PaymentAnalyticsService;
