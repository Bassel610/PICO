const avatarFor = (name, color = 'A61A35') =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${color}&color=fff&size=150`;

const baseUser = (id, email, password, firstName, lastName, opts = {}) => ({
  id,
  email,
  password,
  firstName,
  lastName,
  phone: opts.phone || `+1 555 ${String(Math.floor(1000 + Math.random() * 9000))}`,
  avatar: opts.avatar || avatarFor(`${firstName} ${lastName}`, opts.color),
  isEmailVerified: true,
  isAdmin: !!opts.isAdmin,
  createdAt: opts.createdAt || '2025-09-12T10:00:00Z',
  preferences: { newsletter: true, notifications: true, theme: 'light', ...(opts.preferences || {}) },
});

export const SEED_USERS = [
  baseUser('seed-user-1', 'demo@pico.com', 'demo1234', 'Demo', 'User', { phone: '+1 555 0100' }),
  baseUser('seed-admin-1', 'admin@pico.com', 'admin1234', 'Pico', 'Admin', {
    phone: '+1 555 0101', isAdmin: true, color: '222', createdAt: '2025-01-08T08:30:00Z',
  }),
  baseUser('seed-user-2', 'sara@pico.com', 'sara1234', 'Sara', 'Khalil', {
    phone: '+1 555 0102', color: '2E7D32', preferences: { newsletter: true, notifications: false },
  }),
  baseUser('seed-user-3', 'omar@pico.com', 'omar1234', 'Omar', 'Aboud', {
    phone: '+1 555 0103', color: '0F7AA8', createdAt: '2025-11-03T14:22:00Z',
  }),
  baseUser('seed-user-4', 'lina@pico.com', 'lina1234', 'Lina', 'Mansour', {
    phone: '+1 555 0104', color: '8E44AD', createdAt: '2026-02-18T09:15:00Z',
  }),
  baseUser('seed-user-5', 'james@pico.com', 'james1234', 'James', 'Wilson', {
    phone: '+1 555 0105', color: 'C0392B',
    preferences: { newsletter: false, notifications: true },
  }),
  baseUser('seed-user-6', 'jenna@pico.com', 'jenna1234', 'Jenna', 'Park', {
    phone: '+1 555 0106', color: 'D4A017', createdAt: '2026-03-29T17:42:00Z',
  }),
];

export const sanitizeUser = ({ password: _p, ...u }) => u;
