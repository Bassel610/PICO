export const formatCardNumber = (value) => {
  const v = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
  return v.slice(0, 19);
};

export const formatExpiry = (value) => {
  const v = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
  return v.slice(0, 5);
};

export const formatCvv = (value) => value.replace(/\D/g, '').slice(0, 4);

export const cardType = (number) => {
  const n = number.replace(/\s/g, '');
  if (n.startsWith('4')) return 'visa';
  if (n.startsWith('5') || n.startsWith('2')) return 'mastercard';
  if (n.startsWith('3')) return 'amex';
  if (n.startsWith('6')) return 'discover';
  return 'unknown';
};

export const FIELD_FORMATTERS = {
  cardNumber: formatCardNumber,
  expiryDate: formatExpiry,
  cvv: formatCvv,
};

export const applyFieldFormat = (field, value) =>
  FIELD_FORMATTERS[field] ? FIELD_FORMATTERS[field](value) : value;
