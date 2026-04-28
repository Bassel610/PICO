import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Returns a callback that navigates one step back in history, falling back to
 * a configured path when there is no history entry to pop (e.g. user landed
 * directly on this URL).
 */
export const useGoBack = (fallback = '/') => {
  const navigate = useNavigate();
  return useCallback(() => {
    if (window.history.length > 1) navigate(-1);
    else navigate(fallback, { replace: true });
  }, [navigate, fallback]);
};
