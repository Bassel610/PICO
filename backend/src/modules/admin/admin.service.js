import { db, Timestamp } from '../../config/firebase.js';
import { ordersRepository } from '../orders/orders.repository.js';

const ACTIVE_ORDER_STATUSES = new Set(['confirmed', 'processing', 'shipped', 'delivered']);
const LOW_STOCK_THRESHOLD = 5;

const dayKey = (date) => date.toISOString().slice(0, 10);

const toDate = (createdAt) => {
  if (!createdAt) return null;
  if (typeof createdAt.toDate === 'function') return createdAt.toDate();
  if (createdAt._seconds) return new Date(createdAt._seconds * 1000);
  if (typeof createdAt === 'string') return new Date(createdAt);
  return null;
};

const sinceDate = (days) => Timestamp.fromMillis(Date.now() - days * 86_400_000);

export const adminService = {
  async overview({ days = 30 }) {
    const since = sinceDate(days);
    const orders = await ordersRepository.findInRange({ since: since.toDate() });

    const revenueOrders = orders.filter((o) => ACTIVE_ORDER_STATUSES.has(o.status));
    const revenue = revenueOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const orderCount = orders.length;
    const aov = revenueOrders.length ? revenue / revenueOrders.length : 0;

    // New users — count user docs created within window
    const newUsersSnap = await db
      .collection('users')
      .where('createdAt', '>=', since)
      .count()
      .get()
      .catch(() => null);
    const newUsers = newUsersSnap?.data().count ?? 0;

    // Low stock products
    const lowStockSnap = await db
      .collection('products')
      .where('stockQuantity', '<=', LOW_STOCK_THRESHOLD)
      .limit(50)
      .get();
    const lowStockProducts = lowStockSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    // Top products by revenue
    const productRevenue = new Map();
    for (const order of revenueOrders) {
      for (const item of order.items || []) {
        const key = String(item.id);
        const prev = productRevenue.get(key) || { id: key, name: item.name, revenue: 0, units: 0 };
        prev.revenue += (Number(item.price) || 0) * (Number(item.quantity) || 0);
        prev.units += Number(item.quantity) || 0;
        productRevenue.set(key, prev);
      }
    }
    const topProducts = [...productRevenue.values()]
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    // Status breakdown
    const statusBreakdown = orders.reduce((acc, o) => {
      acc[o.status] = (acc[o.status] || 0) + 1;
      return acc;
    }, {});

    return {
      windowDays: days,
      kpis: {
        revenue: Number(revenue.toFixed(2)),
        orderCount,
        averageOrderValue: Number(aov.toFixed(2)),
        newUsers,
        lowStockCount: lowStockProducts.length,
      },
      topProducts,
      lowStockProducts,
      statusBreakdown,
    };
  },

  async analytics({ days = 30 }) {
    const since = sinceDate(days);
    const orders = await ordersRepository.findInRange({ since: since.toDate() });

    /** @type {Record<string, { date: string, revenue: number, orderCount: number }>} */
    const buckets = {};
    for (let i = 0; i < days; i += 1) {
      const d = new Date(Date.now() - i * 86_400_000);
      buckets[dayKey(d)] = { date: dayKey(d), revenue: 0, orderCount: 0 };
    }

    for (const order of orders) {
      const d = toDate(order.createdAt);
      if (!d) continue;
      const key = dayKey(d);
      const bucket = buckets[key];
      if (!bucket) continue;
      bucket.orderCount += 1;
      if (ACTIVE_ORDER_STATUSES.has(order.status)) {
        bucket.revenue += Number(order.total) || 0;
      }
    }

    const series = Object.values(buckets).sort((a, b) => (a.date < b.date ? -1 : 1));
    return { windowDays: days, series };
  },
};
