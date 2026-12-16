import { useMainContext } from '@/store/MainContext';
import { localCurrentUser } from '@/lib/local-auth';

export function useAdminGuard() {
  const { user } = useMainContext();
  const current = user || localCurrentUser();
  return current?.isAdmin ? 'allowed' : 'denied';
}
