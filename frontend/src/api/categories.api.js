import { apiFetch } from './client.js';

export const listCategories = async () => {
  const { categories } = await apiFetch('/categories');
  return categories;
};

export const getCategory = (id) => apiFetch(`/categories/${encodeURIComponent(id)}`);

// Admin
export const createCategory = (body) =>
  apiFetch('/categories', { method: 'POST', body });

export const updateCategory = (id, body) =>
  apiFetch(`/categories/${encodeURIComponent(id)}`, { method: 'PUT', body });

export const deleteCategory = (id) =>
  apiFetch(`/categories/${encodeURIComponent(id)}`, { method: 'DELETE' });
