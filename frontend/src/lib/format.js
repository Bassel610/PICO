export const formatCurrency = (value) =>
  value == null
    ? '—'
    : `$${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const formatInteger = (value) => (value == null ? '—' : Number(value).toLocaleString());

export const formatKpi = (value, format) => {
  if (format === 'currency') return formatCurrency(value);
  if (format === 'integer') return formatInteger(value);
  return value == null ? '—' : String(value);
};

export const formatFirestoreDate = (createdAt) => {
  if (!createdAt) return '—';
  const d = createdAt._seconds ? new Date(createdAt._seconds * 1000) : new Date(createdAt);
  return d.toLocaleDateString();
};
