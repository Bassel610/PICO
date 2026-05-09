export const PAGES_TEXT = {
  cart: {
    pageTitle: 'Shopping Cart',
    continueShopping: 'Continue Shopping',
    clearCart: 'Clear Cart',
    confirmClearTitle: 'Clear your cart?',
    confirmClear: 'Everything in your cart will be removed. This cannot be undone.',
    confirmClearAction: 'Yes, clear cart',
    summaryTitle: 'Order Summary',
    secureCheckout: 'Secure Checkout',
    sslNotice: 'Secure SSL encrypted checkout',
    shippingTitle: 'Shipping Information',
    shippingLines: [
      'Free shipping on orders over $50',
      'Standard delivery: 5-7 business days',
      'Express delivery available at checkout',
    ],
    trustItems: [
      { color: 'success', title: 'Secure Checkout', body: 'SSL encrypted payment processing' },
      { color: 'primary', title: 'Fast Delivery', body: 'Fresh produce delivered quickly' },
      { color: 'secondary', title: 'Quality Guarantee', body: 'Fresh or your money back' },
    ],
    itemsLabel: (n) => `${n} item${n === 1 ? '' : 's'} in your cart`,
    emptyHero: 'Looks like you have not added any items to your cart yet. Start shopping to fill it up with fresh, organic produce!',
    startShopping: 'Start Shopping',
    estimatedTax: 'Estimated Tax',
  },
  checkout: {
    pageTitle: 'Checkout',
    pageSubtitle: (n) => `Complete your order in ${n} easy steps`,
    backToShopping: 'Back to Shopping',
    previousStep: 'Previous Step',
    placeOrder: 'Place Order',
    continue: 'Continue',
    summaryTitle: 'Order Summary',
    items: (n) => `Items (${n})`,
    cartEmptyTitle: 'Your cart is empty',
    cartEmptyBody: 'Add some products to your cart before proceeding to checkout.',
  },
  static: {
    aboutTitle: 'About Pico',
    contactTitle: 'Contact',
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms of Service',
  },
  wishlistEmpty: {
    title: 'Your wishlist is empty',
    body: 'Save items you love so you can find them later.',
  },
};

export const CHECKOUT_STEPS = [
  { key: 'review', label: 'Cart Review', icon: 'ShoppingCart' },
  { key: 'shipping', label: 'Shipping', icon: 'LocalShipping' },
  { key: 'payment', label: 'Payment', icon: 'Payment' },
  { key: 'confirmation', label: 'Confirmation', icon: 'CheckCircle' },
];
