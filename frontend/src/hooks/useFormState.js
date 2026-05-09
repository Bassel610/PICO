import { useState, useCallback } from 'react';

export function useFormState(initial) {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  const setField = useCallback((field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
    setGeneralError('');
  }, []);

  const reset = useCallback(() => {
    setData(initial);
    setErrors({});
    setGeneralError('');
  }, [initial]);

  return { data, errors, setErrors, generalError, setGeneralError, setField, reset };
}
