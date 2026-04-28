import { apiFetch } from './client.js';

export const registerProfile = (body) =>
  apiFetch('/auth/register-profile', { method: 'POST', auth: true, body });

export const fetchMe = () => apiFetch('/auth/me', { auth: true });
