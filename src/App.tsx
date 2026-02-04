import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ErrorBoundary } from './error-boundary/ErrorBoundary';
import { NetworkStatus } from './components/NetworkStatus';
import { router } from './router';
import { useAuthInit } from './hooks/useAuthInit';
import './index.css';

export const App = () => {
  useAuthInit();

  return (
    <ErrorBoundary>
      <NetworkStatus />
      <RouterProvider router={router} />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '12px',
            padding: '16px',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </ErrorBoundary>
  );
};
