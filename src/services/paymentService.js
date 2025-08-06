// Payment processing service with dummy implementations

export class PaymentService {
  static async processPayment(paymentData, orderData) {
    const { paymentMethod } = paymentData;
    
    // Simulate network delay
    await this.delay(2000);
    
    switch (paymentMethod) {
      case 'card':
        return this.processCreditCard(paymentData, orderData);
      case 'paypal':
        return this.processPayPal(paymentData, orderData);
      case 'apple':
        return this.processApplePay(paymentData, orderData);
      case 'google':
        return this.processGooglePay(paymentData, orderData);
      case 'bank':
        return this.processBankTransfer(paymentData, orderData);
      default:
        throw new Error('Unsupported payment method');
    }
  }

  static async processCreditCard(paymentData, orderData) {
    const { cardNumber, expiryDate, cvv, cardholderName } = paymentData;
    
    // Validate card number (dummy validation)
    if (!this.validateCardNumber(cardNumber)) {
      throw new Error('Invalid card number');
    }
    
    // Validate expiry date
    if (!this.validateExpiryDate(expiryDate)) {
      throw new Error('Invalid or expired card');
    }
    
    // Validate CVV
    if (!this.validateCVV(cvv)) {
      throw new Error('Invalid CVV');
    }
    
    // Simulate payment processing
    const success = Math.random() > 0.1; // 90% success rate
    
    if (!success) {
      throw new Error('Payment declined. Please try a different card.');
    }
    
    return {
      success: true,
      transactionId: this.generateTransactionId(),
      paymentMethod: 'Credit Card',
      last4: cardNumber.replace(/\s/g, '').slice(-4),
      amount: orderData.total,
      currency: 'USD',
      status: 'completed',
      timestamp: new Date().toISOString(),
    };
  }

  static async processPayPal(paymentData, orderData) {
    // Simulate PayPal OAuth flow
    await this.delay(1500);
    
    const success = Math.random() > 0.05; // 95% success rate
    
    if (!success) {
      throw new Error('PayPal payment failed. Please try again.');
    }
    
    return {
      success: true,
      transactionId: this.generateTransactionId(),
      paymentMethod: 'PayPal',
      paypalEmail: 'user@example.com', // Dummy email
      amount: orderData.total,
      currency: 'USD',
      status: 'completed',
      timestamp: new Date().toISOString(),
    };
  }

  static async processApplePay(paymentData, orderData) {
    // Simulate Apple Pay Touch ID/Face ID verification
    await this.delay(1000);
    
    const success = Math.random() > 0.02; // 98% success rate
    
    if (!success) {
      throw new Error('Apple Pay authentication failed. Please try again.');
    }
    
    return {
      success: true,
      transactionId: this.generateTransactionId(),
      paymentMethod: 'Apple Pay',
      deviceId: 'iPhone_' + Math.random().toString(36).substr(2, 9),
      amount: orderData.total,
      currency: 'USD',
      status: 'completed',
      timestamp: new Date().toISOString(),
    };
  }

  static async processGooglePay(paymentData, orderData) {
    // Simulate Google Pay processing
    await this.delay(1200);
    
    const success = Math.random() > 0.03; // 97% success rate
    
    if (!success) {
      throw new Error('Google Pay payment failed. Please try again.');
    }
    
    return {
      success: true,
      transactionId: this.generateTransactionId(),
      paymentMethod: 'Google Pay',
      googleAccount: 'user@gmail.com', // Dummy email
      amount: orderData.total,
      currency: 'USD',
      status: 'completed',
      timestamp: new Date().toISOString(),
    };
  }

  static async processBankTransfer(paymentData, orderData) {
    // Bank transfer takes longer to process
    await this.delay(3000);
    
    return {
      success: true,
      transactionId: this.generateTransactionId(),
      paymentMethod: 'Bank Transfer',
      bankReference: 'BT_' + Math.random().toString(36).substr(2, 12).toUpperCase(),
      amount: orderData.total,
      currency: 'USD',
      status: 'pending', // Bank transfers are usually pending initially
      timestamp: new Date().toISOString(),
      instructions: 'Payment instructions have been sent to your email. Please complete the transfer within 3 business days.',
    };
  }

  // Validation helpers
  static validateCardNumber(cardNumber) {
    const cleanNumber = cardNumber.replace(/\s/g, '');
    
    // Basic length check
    if (cleanNumber.length < 13 || cleanNumber.length > 19) {
      return false;
    }
    
    // Luhn algorithm check (simplified)
    return this.luhnCheck(cleanNumber);
  }

  static validateExpiryDate(expiryDate) {
    if (!/^\d{2}\/\d{2}$/.test(expiryDate)) {
      return false;
    }
    
    const [month, year] = expiryDate.split('/').map(Number);
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    if (month < 1 || month > 12) {
      return false;
    }
    
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      return false;
    }
    
    return true;
  }

  static validateCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
  }

  static luhnCheck(cardNumber) {
    let sum = 0;
    let isEven = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
      let digit = parseInt(cardNumber[i]);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    return sum % 10 === 0;
  }

  // Utility methods
  static generateTransactionId() {
    return 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }

  static delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Get payment method info
  static getPaymentMethodInfo(method) {
    const methods = {
      card: {
        name: 'Credit/Debit Card',
        processingTime: '2-3 seconds',
        fees: 'No additional fees',
        supported: ['Visa', 'Mastercard', 'American Express', 'Discover'],
      },
      paypal: {
        name: 'PayPal',
        processingTime: '1-2 seconds',
        fees: 'No additional fees',
        supported: ['PayPal Balance', 'Linked Bank Account', 'Credit Card'],
      },
      apple: {
        name: 'Apple Pay',
        processingTime: '1 second',
        fees: 'No additional fees',
        supported: ['Touch ID', 'Face ID'],
      },
      google: {
        name: 'Google Pay',
        processingTime: '1-2 seconds',
        fees: 'No additional fees',
        supported: ['Fingerprint', 'PIN', 'Pattern'],
      },
      bank: {
        name: 'Bank Transfer',
        processingTime: '1-3 business days',
        fees: 'No additional fees',
        supported: ['Direct Bank Transfer'],
      },
    };
    
    return methods[method] || null;
  }

  // Simulate refund processing
  static async processRefund(transactionId, amount, reason) {
    await this.delay(1500);
    
    return {
      success: true,
      refundId: 'REF_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      originalTransactionId: transactionId,
      refundAmount: amount,
      reason: reason,
      status: 'processed',
      estimatedArrival: '3-5 business days',
      timestamp: new Date().toISOString(),
    };
  }
}

export default PaymentService;
