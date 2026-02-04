import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/store';

export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading, isInitialized } = useAppSelector((state) => state.auth);

  if (!isInitialized || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
