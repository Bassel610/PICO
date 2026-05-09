import { useEffect, useState } from 'react';
import { useMainContext } from '@/store/MainContext';
import { PAYMENT_INITIAL } from '@/constants/checkout.options';
import { applyFieldFormat } from '@/lib/checkout-format';

const HYDRATABLE = [
  'cardholderName', 'billingAddress', 'billingFirstName', 'billingLastName',
  'billingAddress1', 'billingCity', 'billingState', 'billingZipCode', 'billingCountry',
];

export function usePaymentForm({ data, onChange }) {
  const { savedPaymentDetails } = useMainContext();
  const [formData, setFormData] = useState({ ...PAYMENT_INITIAL, ...data });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (savedPaymentDetails && !data.cardholderName) {
      setFormData((prev) => {
        const hydrated = { ...prev };
        HYDRATABLE.forEach((k) => { hydrated[k] = savedPaymentDetails[k] ?? prev[k]; });
        return hydrated;
      });
    }
  }, [savedPaymentDetails, data.cardholderName]);

  const setField = (field, value) => {
    const formatted = applyFieldFormat(field, value);
    setFormData((prev) => {
      const next = { ...prev, [field]: formatted };
      onChange(next);
      return next;
    });
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  return { data: formData, errors, setField };
}
