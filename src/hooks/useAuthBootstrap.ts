import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { authChecked } from '@/features/authBootstrapSlice';
import { useRefreshSessionMutation } from '@/services/authApi';
import { setCsrfToken } from '@/lib/csrfStore';

export const useAuthBootstrap = () => {
  const dispatch = useDispatch();
  const [refresh] = useRefreshSessionMutation();

  useEffect(() => {
    const init = async () => {
      try {
        const res = await refresh().unwrap();

        if (res?.csrfToken) {
          setCsrfToken(res.csrfToken);
        }
      } catch (err) {
        console.error('Error during auth check:', err);
      } finally {
        dispatch(authChecked());
      }
    };

    init();
  }, [dispatch, refresh]);
};
