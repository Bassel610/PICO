export const ADMIN_TEXT = {
  brand: 'PICO Admin',
  backToStore: 'Back to store',
  signOut: 'Sign out',
  dashboard: {
    title: 'Overview',
    windowDays: (n) => `Last ${n} days`,
    revenue: (n) => `Revenue (last ${n} days)`,
    ordersPerDay: 'Orders per day',
    revenueLabel: 'Revenue',
    ordersLabel: 'Orders',
    aov: 'Avg order value',
    newUsers: 'New users',
    statusTitle: 'Order status',
    noOrders: 'No orders yet.',
    noSales: 'No sales yet.',
    topProducts: 'Top products by revenue',
    lowStock: (n) => `Low stock (${n})`,
    failed: 'Failed to load dashboard',
  },
  products: {
    title: 'Products',
    new: 'New product',
    search: 'Search products',
    edit: 'Edit product',
    inStock: 'In stock',
    outOfStock: 'Out',
    deleteTitle: 'Delete product',
    confirmDelete: (name) => `Delete "${name}"? This cannot be undone.`,
    loading: 'Loading…',
    noMatch: 'No products match.',
  },
  categories: {
    title: 'Categories',
    new: 'New category',
    edit: 'Edit category',
    deleteTitle: 'Delete category',
    confirmDelete: (name) => `Delete "${name}"? This cannot be undone.`,
    empty: 'No categories yet — add one.',
    slugHint: 'Lowercase, hyphen-separated',
  },
  orders: {
    title: 'Orders',
    statusFilter: 'Status',
    allStatuses: 'All statuses',
    update: (id) => `Update order ${id}`,
    loading: 'Loading…',
    empty: 'No orders.',
  },
  users: {
    title: 'Users',
    search: 'Search by email',
    loading: 'Loading…',
    empty: 'No users match.',
  },
  siteContent: {
    title: 'Site Content',
    sectionTitle: 'Section Title (optional)',
    saved: 'Saved successfully.',
    saving: 'Saving…',
    save: 'Save',
  },
  common: {
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
  },
};

export const ORDER_STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];

export const ORDER_STATUS_COLOR = {
  pending: 'default',
  confirmed: 'info',
  processing: 'warning',
  shipped: 'primary',
  delivered: 'success',
  cancelled: 'error',
  refunded: 'secondary',
};

export const SITE_CONTENT_SLUGS = [
  { id: 'footer', label: 'Footer' },
  { id: 'home-hero', label: 'Home Hero' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'terms', label: 'Terms' },
];
