import { useEffect } from 'react';
import { useAppDispatch } from '../store/store';
import { getCurrentUser } from '../store/reducers/authSlice';

export const useAuthInit = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    console.log('🔐 Auth Init: Fetching current user...');
    dispatch(getCurrentUser())
      .unwrap()
      .then((user) => {
        console.log('✅ Auth Init: User loaded', user);
      })
      .catch((error) => {
        console.log('❌ Auth Init: Failed to load user', error);
      });
  }, [dispatch]);
};
