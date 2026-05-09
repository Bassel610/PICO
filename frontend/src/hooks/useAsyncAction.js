import { useState, useCallback } from 'react';

export function useAsyncAction(action, { onError, onSuccess } = {}) {
  const [isLoading, setIsLoading] = useState(false);

  const run = useCallback(
    async (...args) => {
      setIsLoading(true);
      try {
        const result = await action(...args);
        onSuccess?.(result);
        return result;
      } catch (err) {
        onError?.(err);
      } finally {
        setIsLoading(false);
      }
    },
    [action, onError, onSuccess]
  );

  return { isLoading, run };
}
