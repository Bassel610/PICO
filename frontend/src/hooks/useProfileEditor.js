import { useCallback, useState } from 'react';
import authService from '@/api/auth.service';
import { PROFILE_INITIAL, PROFILE_PREFS_INITIAL, PROFILE_TEXT } from '@/constants/profile.text';

const buildFormData = (user) => ({
  ...PROFILE_INITIAL,
  firstName: user?.firstName ?? '',
  lastName: user?.lastName ?? '',
  email: user?.email ?? '',
  phone: user?.phone ?? '',
  address: user?.address ?? '',
  city: user?.city ?? '',
  state: user?.state ?? '',
  zipCode: user?.zipCode ?? '',
  country: user?.country ?? PROFILE_INITIAL.country,
});

const buildPrefs = (user) => ({ ...PROFILE_PREFS_INITIAL, ...(user?.preferences ?? {}) });

export function useProfileEditor(user, setUser) {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [data, setData] = useState(buildFormData(user));
  const [prefs, setPrefs] = useState(buildPrefs(user));

  const reset = useCallback(() => {
    setData(buildFormData(user));
    setPrefs(buildPrefs(user));
    setError('');
    setSuccess('');
  }, [user]);

  const setField = (name, value) => {
    setData((d) => ({ ...d, [name]: value }));
    setError(''); setSuccess('');
  };
  const setPref = (name, value) => setPrefs((p) => ({ ...p, [name]: value }));

  const start = () => { setIsEditing(true); setError(''); setSuccess(''); };
  const cancel = () => { setIsEditing(false); reset(); };

  const save = async () => {
    setIsLoading(true); setError(''); setSuccess('');
    try {
      const updated = await authService.updateProfile({ ...data, preferences: prefs });
      setUser(updated);
      setIsEditing(false);
      setSuccess(PROFILE_TEXT.saveSuccess);
    } catch (e) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  return { data, prefs, isEditing, isLoading, error, success, setField, setPref, start, cancel, save };
}
