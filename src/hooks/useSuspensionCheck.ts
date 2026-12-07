import { useEffect } from 'react';

import { useAuth } from '@/provider/AuthProvider';
import { fetchProfile } from '@/services/profile';
import { setUserDetailToLS } from '@/utils/localstorage';

export const useSuspensionCheck = () => {
  const { auth, setAuth } = useAuth();

  useEffect(() => {
    const checkSuspensionStatus = async () => {
      if (!auth?.user?.id) return;

      try {
        const updatedUser = await fetchProfile(auth.user.id);
        if (!updatedUser) return;

        // If user was suspended but now isn't, update the state
        if (auth.user.isSuspended && !updatedUser.isSuspended) {
          setUserDetailToLS(updatedUser);
          setAuth((prev) => (prev ? { ...prev, user: updatedUser } : null));
        }
        // If user wasn't suspended but now is, update the state
        else if (!auth.user.isSuspended && updatedUser.isSuspended) {
          setUserDetailToLS(updatedUser);
          setAuth((prev) => (prev ? { ...prev, user: updatedUser } : null));
        }
      } catch (error) {
        console.error('Failed to check suspension status:', error);
      }
    };

    // Check immediately and then every 5 minutes
    checkSuspensionStatus();
    const interval = setInterval(checkSuspensionStatus, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [auth?.user?.id, setAuth]);

  return null;
};
