import { apiFetch } from './client.js';

// Analytics
export const getOverview = (days = 30) =>
  apiFetch('/admin/overview', { auth: true, query: { days } });

export const getAnalytics = (days = 30, granularity = 'day') =>
  apiFetch('/admin/analytics', { auth: true, query: { days, granularity } });

// Users
export const listUsers = ({ limit = 50, cursor, search } = {}) =>
  apiFetch('/admin/users', { auth: true, query: { limit, cursor, search } });

export const updateUser = (uid, body) =>
  apiFetch(`/admin/users/${encodeURIComponent(uid)}`, { method: 'PATCH', auth: true, body });

// Orders
export const listOrders = ({ status, userId, limit = 100, cursor } = {}) =>
  apiFetch('/admin/orders', { auth: true, query: { status, userId, limit, cursor } });

export const updateOrder = (id, body) =>
  apiFetch(`/admin/orders/${encodeURIComponent(id)}`, { method: 'PATCH', auth: true, body });
