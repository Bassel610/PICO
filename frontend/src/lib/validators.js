export const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());

export const isStrongPassword = (value) =>
  typeof value === 'string' && value.length >= 8 && /\d/.test(value);

export const passwordsMatch = (a, b) => a === b;
