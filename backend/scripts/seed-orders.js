/**
 * Seeds 60 days of demo orders so the admin dashboard charts have data.
 * Run: node scripts/seed-orders.js
 */
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import admin from 'firebase-admin';

const __dir = dirname(fileURLToPath(import.meta.url));
const key = JSON.parse(readFileSync(resolve(__dir, '../serviceAccountKey.json'), 'utf8'));
if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.cert(key) });
const db = admin.firestore();
const FieldValue = admin.firestore.FieldValue;
const Timestamp = admin.firestore.Timestamp;

const PRODUCTS = [
  { id: 'p1', name: 'Organic Strawberries', price: 4.99, category: 'Fruits' },
  { id: 'p2', name: 'Sidr Raw Honey', price: 24.99, category: 'Honey' },
  { id: 'p3', name: 'Free-Range Eggs', price: 6.49, category: 'Dairy' },
  { id: 'p4', name: 'Mango Alphonso', price: 8.99, category: 'Fruits' },
  { id: 'p5', name: 'Baby Spinach', price: 2.99, category: 'Vegetables' },
  { id: 'p6', name: 'Greek Yogurt', price: 3.99, category: 'Dairy' },
  { id: 'p7', name: 'Organic Carrots', price: 1.99, category: 'Vegetables' },
  { id: 'p8', name: 'Wildflower Honey', price: 12.99, category: 'Honey' },
];

const STATUSES = ['delivered', 'delivered', 'delivered', 'shipped', 'processing', 'confirmed', 'cancelled'];
const CUSTOMERS = [
  { userId: 'user1', email: 'sarah@example.com', name: 'Sarah Johnson' },
  { userId: 'user2', email: 'michael@example.com', name: 'Michael Chen' },
  { userId: 'user3', email: 'emily@example.com', name: 'Emily Rodriguez' },
  { userId: 'user4', email: 'david@example.com', name: 'David Thompson' },
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rand = (min, max) => Math.random() * (max - min) + min;

function makeOrder(daysAgo) {
  const customer = pick(CUSTOMERS);
  const status = pick(STATUSES);
  const itemCount = Math.floor(rand(1, 4));
  const items = [];
  const usedProducts = new Set();

  for (let i = 0; i < itemCount; i++) {
    let product;
    do { product = pick(PRODUCTS); } while (usedProducts.has(product.id));
    usedProducts.add(product.id);
    const quantity = Math.floor(rand(1, 4));
    items.push({ id: product.id, name: product.name, price: product.price, category: product.category, quantity });
  }

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal > 30 ? 0 : 4.99;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const ts = Timestamp.fromMillis(Date.now() - daysAgo * 86_400_000 - Math.floor(rand(0, 86_400_000)));

  return {
    userId: customer.userId,
    customerEmail: customer.email,
    customerName: customer.name,
    items,
    subtotal: Number(subtotal.toFixed(2)),
    shippingCost: Number(shipping.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    total: Number(total.toFixed(2)),
    status,
    shippingAddress: { address1: '123 Main St', city: 'Dubai', country: 'UAE' },
    createdAt: ts,
    updatedAt: ts,
  };
}

(async () => {
  const col = db.collection('orders');
  let count = 0;
  // ~3 orders per day for 60 days
  for (let day = 0; day < 60; day++) {
    const ordersToday = Math.floor(rand(1, 6));
    for (let j = 0; j < ordersToday; j++) {
      await col.add(makeOrder(day));
      count++;
    }
  }
  console.log(`✓ Seeded ${count} demo orders (60 days).`);
  process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
