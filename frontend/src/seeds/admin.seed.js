import { SEED_ORDERS } from './orders.seed';
import { SEED_USERS, sanitizeUser } from './users.seed';
import { SEED_PRODUCTS } from './products.seed';

const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];

const round2 = (n) => Math.round(n * 100) / 100;

const buildOverview = (windowDays = 30) => {
  const revenue = SEED_ORDERS
    .filter((o) => o.status !== 'cancelled' && o.status !== 'refunded')
    .reduce((s, o) => s + o.total, 0);
  const orderCount = SEED_ORDERS.length;
  const averageOrderValue = orderCount ? revenue / orderCount : 0;

  const statusBreakdown = STATUSES.reduce((acc, st) => {
    const n = SEED_ORDERS.filter((o) => o.status === st).length;
    if (n) acc[st] = n;
    return acc;
  }, {});

  const sales = {};
  SEED_ORDERS.forEach((o) => {
    o.items.forEach((it) => {
      const cur = sales[it.productId] || { id: it.productId, name: it.name, units: 0, revenue: 0 };
      cur.units += it.quantity;
      cur.revenue = round2(cur.revenue + it.price * it.quantity);
      sales[it.productId] = cur;
    });
  });
  const topProducts = Object.values(sales).sort((a, b) => b.revenue - a.revenue).slice(0, 5);

  const lowStockProducts = SEED_PRODUCTS
    .filter((p) => p.stockQuantity != null && p.stockQuantity < 25)
    .sort((a, b) => a.stockQuantity - b.stockQuantity)
    .slice(0, 8)
    .map(({ id, name, category, stockQuantity }) => ({ id, name, category, stockQuantity }));

  return {
    windowDays,
    kpis: {
      revenue: round2(revenue),
      orderCount,
      averageOrderValue: round2(averageOrderValue),
      newUsers: SEED_USERS.length,
    },
    statusBreakdown,
    topProducts,
    lowStockProducts,
  };
};

const buildAnalytics = (days = 30) => {
  const today = new Date();
  const series = Array.from({ length: days }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (days - 1 - i));
    const date = d.toISOString().slice(0, 10);
    const seed = (d.getDate() * 7 + d.getMonth() * 13) % 17;
    const orderCount = 2 + (seed % 9);
    const revenue = round2(orderCount * (18 + (seed % 12)) + (seed * 1.7));
    return { date, revenue, orderCount };
  });
  return { granularity: 'day', series };
};

export const SEED_ADMIN_OVERVIEW = (days) => buildOverview(days);
export const SEED_ADMIN_ANALYTICS = (days) => buildAnalytics(days);
export const SEED_ADMIN_USERS = { items: SEED_USERS.map(sanitizeUser) };
export const SEED_ADMIN_ORDERS = { items: SEED_ORDERS };
