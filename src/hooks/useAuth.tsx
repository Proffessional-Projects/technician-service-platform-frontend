import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { IUser, Providers } from '@/@types/auth';
import { MUTATION_STATUS } from '@/constants';
import { useAuth } from '@/provider/AuthProvider';
import { ROUTES } from '@/routes';
import {
  facebookLogin,
  googleLogin,
  verifyFacebookLogin,
  verifyGoogleLogin,
} from '@/services/auth';
import { setTokenToLS, setUserDetailToLS } from '@/utils/localstorage';

import { useGenericMutation } from './useMutationData';

export const useGoogleLogin = () => {
  return useGenericMutation<string, boolean>(async (role: string) => {
    const success = await googleLogin(role);
    return success;
  });
};

export const useFacebookLogin = () => {
  return useGenericMutation<string, boolean>(async (role: string) => {
    const success = await facebookLogin(role);
    return success;
  });
};

export const useVerifyAuthProviderLogin = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { setAuth } = useAuth();

  useEffect(() => {
    if (!(location && navigate)) return;
    const params = new URLSearchParams(location.search);
    const success = params.get(MUTATION_STATUS.SUCCESS);
    const accessToken = params.get('token');
    const provider = params.get('provider');

    if (success === 'true' && accessToken) {
      if (provider === Providers.GOOGLE) {
        verifyGoogleLogin(accessToken).then((response) => {
          if (response) {
            setAuth({ user: response.user, token: response.token.accessToken });
            setUserDetailToLS(response.user as IUser);
            setTokenToLS(response.token.accessToken);
            navigate(ROUTES.BOOKINGS, { replace: true });
          }
        });
        return;
      }

      verifyFacebookLogin(accessToken).then((response) => {
        if (response) {
          setAuth({ user: response.user, token: response.token.accessToken });
          setUserDetailToLS(response.user as IUser);
          setTokenToLS(response.token.accessToken);
          navigate(ROUTES.BOOKINGS, { replace: true });
        }
      });
    }
  }, [location, navigate]);
};

export const useVerifyFacebookLogin = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { setAuth } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const success = params.get(MUTATION_STATUS.SUCCESS);
    const accessToken = params.get('token');

    if (success === 'true' && accessToken) {
      verifyFacebookLogin(accessToken).then((response) => {
        if (response) {
          setAuth({ user: response.user, token: response.token.accessToken });
          setUserDetailToLS(response.user as IUser);
          setTokenToLS(response.token.accessToken);
          navigate(ROUTES.BOOKINGS, { replace: true });
        }
      });
    }
  }, [location, navigate]);
};
