import { apiFetch } from './client.js';

// Analytics
export const getOverview = (days = 30) =>
  apiFetch('/admin/overview', { query: { days } });

export const getAnalytics = (days = 30, granularity = 'day') =>
  apiFetch('/admin/analytics', { query: { days, granularity } });

// Users
export const listUsers = ({ limit = 50, cursor, search } = {}) =>
  apiFetch('/admin/users', { query: { limit, cursor, search } });

export const updateUser = (uid, body) =>
  apiFetch(`/admin/users/${encodeURIComponent(uid)}`, { method: 'PATCH', body });

// Orders
export const listOrders = ({ status, userId, limit = 100, cursor } = {}) =>
  apiFetch('/admin/orders', { query: { status, userId, limit, cursor } });

export const updateOrder = (id, body) =>
  apiFetch(`/admin/orders/${encodeURIComponent(id)}`, { method: 'PATCH', body });
