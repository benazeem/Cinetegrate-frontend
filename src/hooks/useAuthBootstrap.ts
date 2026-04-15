import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { authChecked } from '@/features/authBootstrapSlice';
import { useRefreshSessionMutation } from '@/services/authApi';

export const useAuthBootstrap = () => {
  const dispatch = useDispatch();
  const [refresh] = useRefreshSessionMutation();

  useEffect(() => {
    refresh().finally(() => {
      dispatch(authChecked());
    });
  }, [dispatch, refresh]);
};
