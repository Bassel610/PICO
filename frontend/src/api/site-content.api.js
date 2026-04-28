import { apiFetch } from './client.js';

export const getSiteContent = (slug) => apiFetch(`/site-content/${encodeURIComponent(slug)}`);

export const listSiteContent = async () => {
  const { items } = await apiFetch('/site-content');
  return items;
};

// Admin
export const upsertSiteContent = (slug, body) =>
  apiFetch(`/site-content/${encodeURIComponent(slug)}`, { method: 'PUT', auth: true, body });
