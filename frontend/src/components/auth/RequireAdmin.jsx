import { Navigate } from 'react-router-dom';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import VerifyingScreen from '@/atoms/VerifyingScreen';

const RequireAdmin = ({ children }) => {
  const status = useAdminGuard();
  if (status === 'loading') return <VerifyingScreen />;
  if (status === 'denied') return <Navigate to="/" replace />;
  return children;
};

export default RequireAdmin;
