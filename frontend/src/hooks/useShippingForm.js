import { useEffect, useState } from 'react';
import { SHIPPING_INITIAL } from '@/constants/checkout.options';

const isAllEmpty = (data) =>
  Object.entries(data).every(([k, v]) => k === 'country' || !v);

export function useShippingForm({ data, user, onChange }) {
  const [formData, setFormData] = useState({ ...SHIPPING_INITIAL, ...data });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user && isAllEmpty(formData)) {
      setFormData((prev) => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        zipCode: user.zipCode || '',
      }));
    }
  }, [user]);

  const setField = (field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      onChange(next);
      return next;
    });
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  return { data: formData, errors, setField };
}
