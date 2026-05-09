import { isValidEmail } from './validators';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

export const validateField = (field, value) => {
  const v = String(value ?? '');
  switch (field) {
    case 'email': return isValidEmail(v) ? '' : CHECKOUT_TEXT.errors.email;
    case 'phone': return /^\+?[\d\s\-()]{10,}$/.test(v) ? '' : CHECKOUT_TEXT.errors.phone;
    case 'zipCode': return /^\d{5}(-\d{4})?$/.test(v) ? '' : CHECKOUT_TEXT.errors.zip;
    default: return v.trim() ? '' : CHECKOUT_TEXT.errors.required;
  }
};

export const labelOfField = (field) => field.replace(/([A-Z])/g, ' $1').toLowerCase();
