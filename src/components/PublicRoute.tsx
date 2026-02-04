import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/store';

export const PublicRoute = () => {
  const { isAuthenticated, isLoading, isInitialized, user } = useAppSelector((state) => state.auth);
  const location = useLocation();

  if (!isInitialized || isLoading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      );
  }

  if (isAuthenticated) {
    // Allow access to verify-email if user is not verified
    if (location.pathname === '/verify-email' && !user?.isVerified) {
      return <Outlet />;
    }
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
