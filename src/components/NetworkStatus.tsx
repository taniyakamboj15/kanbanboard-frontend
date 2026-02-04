import { useEffect } from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import toast from 'react-hot-toast';

export const NetworkStatus = () => {
  const isOnline = useOnlineStatus();

  useEffect(() => {
    if (!isOnline) {
      toast.error('You are offline. Some features may not work.', {
        duration: Infinity,
        id: 'offline-toast',
        icon: '📡',
      });
    } else {
      toast.dismiss('offline-toast');
      const wasOffline = sessionStorage.getItem('was-offline');
      if (wasOffline) {
        toast.success('Back online!', {
          duration: 3000,
          icon: '✅',
        });
        sessionStorage.removeItem('was-offline');
      }
    }

    if (!isOnline) {
      sessionStorage.setItem('was-offline', 'true');
    }
  }, [isOnline]);

  return null;
};
