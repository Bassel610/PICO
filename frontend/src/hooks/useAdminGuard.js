import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { useMainContext } from '@/store/MainContext';
import { fetchMe } from '@/api/auth.api';
import { auth } from '@/api/firebase';
import { localCurrentUser } from '@/lib/local-auth';

const decideFromLocal = () => {
  const local = localCurrentUser();
  if (!local) return 'denied';
  return local.isAdmin ? 'allowed' : 'denied';
};

export function useAdminGuard() {
  const { setUser } = useMainContext();
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (cancelled) return;
      if (!firebaseUser) return setStatus(decideFromLocal());
      try {
        await firebaseUser.getIdToken(true);
        const profile = await fetchMe();
        if (cancelled) return;
        setUser(profile);
        setStatus(profile?.isAdmin ? 'allowed' : 'denied');
      } catch (err) {
        console.warn('Admin verification failed, falling back to local cache:', err);
        if (!cancelled) setStatus(decideFromLocal());
      }
    });
    return () => {
      cancelled = true;
      unsub();
    };
  }, [setUser]);

  return status;
}
