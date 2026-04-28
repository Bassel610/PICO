import { apiFetch } from './client.js';

export const getMyProfile = () => apiFetch('/users/profile', { auth: true });

export const updateMyProfile = (patch) =>
  apiFetch('/users/profile', { method: 'PUT', auth: true, body: patch });
