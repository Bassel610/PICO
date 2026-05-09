import { Navigate, useLocation } from 'react-router-dom';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import LoadingScreen from '@/atoms/LoadingScreen';
import { AUTH_TEXT } from '@/constants/auth.text';

const RequireAdmin = ({ children }) => {
  const status = useAdminGuard();
  const location = useLocation();

  if (status === 'loading') return <LoadingScreen label={AUTH_TEXT.admin.verifying} />;
  if (status === 'denied') return <Navigate to="/" replace state={{ from: location }} />;
  return children;
};

export default RequireAdmin;
