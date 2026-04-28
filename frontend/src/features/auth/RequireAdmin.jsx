import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import { onAuthStateChanged } from 'firebase/auth';
import { useMainContext } from '@/store/MainContext';
import { fetchMe } from '@/api/auth.api';
import { auth } from '@/api/firebase';

export default function RequireAdmin({ children }) {
  const { setUser } = useMainContext();
  const location = useLocation();
  const [status, setStatus] = useState('loading'); // 'loading' | 'allowed' | 'denied'

  useEffect(() => {
    let cancelled = false;

    // Wait for Firebase to restore the session (onAuthStateChanged fires once
    // with the current user — null if not signed in, User object if signed in).
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (cancelled) return;

      if (!firebaseUser) {
        setStatus('denied');
        return;
      }

      try {
        // Force-refresh the ID token so freshly granted custom claims arrive.
        await firebaseUser.getIdToken(true);
        const profile = await fetchMe();
        if (cancelled) return;
        setUser(profile);
        setStatus(profile?.isAdmin ? 'allowed' : 'denied');
      } catch (err) {
        console.warn('Admin verification failed:', err);
        if (!cancelled) setStatus('denied');
      }
    });

    return () => {
      cancelled = true;
      unsub();
    };
  }, [setUser]);

  if (status === 'loading') {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          gap: 2,
        }}
      >
        <CircularProgress />
        <Typography color="text.secondary">Verifying access…</Typography>
      </Box>
    );
  }

  if (status === 'denied') {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
}
