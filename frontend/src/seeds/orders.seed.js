const item = (productId, name, price, quantity) => ({ productId, name, price, quantity });

const order = ({ id, userId, status, placedAt, deliveredAt, items, shipping = 0, taxRate = 0.08 }) => {
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  return {
    id,
    userId,
    status,
    placedAt,
    deliveredAt,
    items,
    subtotal: Math.round(subtotal * 100) / 100,
    shipping,
    tax,
    total: Math.round((subtotal + shipping + tax) * 100) / 100,
  };
};

export const SEED_ORDERS = [
  order({
    id: 'ord-1001',
    userId: 'seed-user-1',
    status: 'delivered',
    placedAt: '2026-04-12T10:24:00Z',
    deliveredAt: '2026-04-13T14:10:00Z',
    items: [
      item('p-apple', 'Organic Apples', 2.49, 3),
      item('p-milk', 'Whole Milk', 4.29, 1),
    ],
  }),
  order({
    id: 'ord-1002',
    userId: 'seed-user-1',
    status: 'shipped',
    placedAt: '2026-05-02T09:00:00Z',
    items: [
      item('p-salmon', 'Atlantic Salmon', 12.99, 1),
      item('p-rice', 'Basmati Rice', 5.99, 1),
    ],
    shipping: 4.99,
  }),
  order({
    id: 'ord-1003',
    userId: 'seed-user-2',
    status: 'processing',
    placedAt: '2026-05-08T18:15:00Z',
    items: [item('p-coffee', 'Single Origin Coffee', 13.99, 2)],
  }),
  order({
    id: 'ord-1004',
    userId: 'seed-user-3',
    status: 'delivered',
    placedAt: '2026-04-25T11:42:00Z',
    deliveredAt: '2026-04-27T13:05:00Z',
    items: [
      item('p-strawberry', 'Strawberries', 4.99, 2),
      item('p-yogurt', 'Greek Yogurt', 5.49, 1),
      item('p-honey', 'Wildflower Honey', 8.99, 1),
    ],
  }),
  order({
    id: 'ord-1005',
    userId: 'seed-user-4',
    status: 'cancelled',
    placedAt: '2026-04-30T08:11:00Z',
    items: [item('p-pizza', 'Margherita Pizza', 6.99, 3)],
  }),
  order({
    id: 'ord-1006',
    userId: 'seed-user-5',
    status: 'shipped',
    placedAt: '2026-05-06T14:30:00Z',
    items: [
      item('p-chicken', 'Chicken Breast', 7.99, 2),
      item('p-spinach', 'Baby Spinach', 3.99, 2),
      item('p-olive-oil', 'Cold-Pressed Olive Oil', 12.99, 1),
    ],
    shipping: 4.99,
  }),
  order({
    id: 'ord-1007',
    userId: 'seed-user-6',
    status: 'pending',
    placedAt: '2026-05-09T07:55:00Z',
    items: [
      item('p-avocado', 'Hass Avocados', 1.79, 6),
      item('p-bread', 'Sourdough Loaf', 4.49, 1),
      item('p-eggs', 'Free-Range Eggs', 4.99, 1),
    ],
  }),
  order({
    id: 'ord-1008',
    userId: 'seed-user-2',
    status: 'delivered',
    placedAt: '2026-03-21T13:20:00Z',
    deliveredAt: '2026-03-23T10:48:00Z',
    items: [
      item('p-blueberry', 'Wild Blueberries', 5.99, 2),
      item('p-coffee', 'Single Origin Coffee', 13.99, 1),
    ],
  }),
];
