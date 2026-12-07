/* eslint-disable max-lines */
import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';

import { IUser, Providers } from '@/@types/auth';
import FacebookIcon from '@/assets/svgs/Facebook.svg';
import GoogleIcon from '@/assets/svgs/google.svg';
import Logo from '@/assets/svgs/logoWhiteIcon.svg';
import CircularLoader from '@/components/ClipLoader';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import {
  LOCAL_CONSTANT,
  MUTATION_STATUS,
  USER_ROLE,
  USER_TYPE,
} from '@/constants';
import { useFacebookLogin, useGoogleLogin } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { PUBLIC_ROUTES, ROUTES } from '@/routes';
import { verifyFacebookLogin, verifyGoogleLogin } from '@/services/auth';
import { setTokenToLS, setUserDetailToLS } from '@/utils/localstorage';

import SignUp, { SignUpProps } from '../SignUp';

import { CarouselPlugin } from './Carousel';
import LineForOrOption from './LineForOrOption';

interface IAuthWrapperProps {
  children: React.ReactNode;
}

const AuthWrapper: React.FC<IAuthWrapperProps> = ({ children }) => {
  const staticText = strings.signIn;
  const signupText = strings.signUp;
  const location = useLocation();
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const isSignupPage = location.pathname === PUBLIC_ROUTES.SIGNUP;
  const [selectedRole, setSelectedRole] = useState<USER_ROLE | ''>('');
  const [isVerifyingToken, setIsVerifyingToken] = useState<boolean>(false);

  const { mutate: loginWithGoogle } = useGoogleLogin();
  const { mutateAsync: loginWithFacebook } = useFacebookLogin();

  const handleGoogleLogin = () => {
    if (isSignupPage && !selectedRole) {
      toast.error('Please select a role first');
      return;
    }
    loginWithGoogle(isSignupPage ? selectedRole : '');
  };

  const handleFacebookLogin = () => {
    if (isSignupPage && !selectedRole) {
      toast.error('Please select a role first');
      return;
    }
    loginWithFacebook(isSignupPage ? selectedRole : '');
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const success = params.get(MUTATION_STATUS.SUCCESS);
    const accessToken = params.get('token');
    const provider = params.get('provider');
    const error = params.get('error');

    if (error) {
      toast.error(error);
      navigate(PUBLIC_ROUTES.LOGIN, { replace: true });
      return;
    }
    if (success === 'true' && accessToken) {
      setIsVerifyingToken(true);
      const verifyLogin = async () => {
        try {
          const response =
            provider === Providers.GOOGLE
              ? await verifyGoogleLogin(accessToken)
              : await verifyFacebookLogin(accessToken);

          if (response) {
            if (response.user.role === USER_TYPE.TECHNICIAN) {
              if (!(response?.user?.technician?.skillSet ?? []).length) {
                setTokenToLS(
                  response.token.accessToken,
                  LOCAL_CONSTANT.ONBOARDING_TOKEN,
                );
                navigate(PUBLIC_ROUTES.TECHNICIAN_DETAILS, { replace: true });
                return;
              } else if (!response?.user?.technician?.verifiedByAdmin) {
                toast.error('Verification in process');
                return;
              }
            }
            setAuth({
              user: response.user,
              token: response.token.accessToken,
            });
            setUserDetailToLS(response.user as IUser);
            setTokenToLS(response.token.accessToken);
            navigate(ROUTES.BOOKINGS, { replace: true });
          }
        } catch (error) {
          console.error('Login verification failed:', error);
          toast.error('Authentication failed. Please try again.');
        } finally {
          setIsVerifyingToken(false);
        }
      };

      verifyLogin();
    }
  }, [location.search]);

  const isLoginOrSignup =
    location.pathname === PUBLIC_ROUTES.LOGIN ||
    location.pathname === PUBLIC_ROUTES.SIGNUP;
  const showCarousel = location.pathname !== PUBLIC_ROUTES.TECHNICIAN_DETAILS;

  const wrappedChildren = React.Children.map(children, (child) => {
    if (React.isValidElement(child)) {
      const isSignUpComponent =
        (child.type as React.ComponentType).displayName ===
          SignUp.displayName || child.type === SignUp;

      if (isSignUpComponent) {
        return React.cloneElement<SignUpProps>(
          child as React.ReactElement<SignUpProps>,
          {
            onRoleChange: setSelectedRole,
          },
        );
      }
    }
    return child;
  });

  const dynamicText = useMemo(() => {
    const labels = {
      login: {
        text: staticText.needAnAccount,
        action: {
          label: staticText.signUp,
          onClick: () => navigate(PUBLIC_ROUTES.SIGNUP),
        },
      },
      signup: {
        text: signupText.alreadyHaveAnAccount,
        action: {
          label: signupText.signIn,
          onClick: () => navigate(PUBLIC_ROUTES.LOGIN),
        },
      },
    };

    if (location.pathname === PUBLIC_ROUTES.LOGIN) {
      return (
        <Typography variant='md' className='flex justify-center w-full pt-8'>
          {labels.login.text}&nbsp;
          <div
            className='cursor-pointer text-primary'
            onClick={labels.login.action.onClick}
          >
            {labels.login.action.label}
          </div>
        </Typography>
      );
    } else if (location.pathname === PUBLIC_ROUTES.SIGNUP) {
      return (
        <Typography variant='md' className='flex justify-center w-full lg:pt-6'>
          {labels.signup.text}&nbsp;
          <div
            className='cursor-pointer text-primary'
            onClick={labels.signup.action.onClick}
          >
            {labels.signup.action.label}
          </div>
        </Typography>
      );
    }
    return null;
  }, [location.pathname, staticText, signupText, navigate]);

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 bg-black/50 flex items-center justify-center z-50',
          {
            hidden: !isVerifyingToken,
          },
        )}
      >
        <CircularLoader />
      </div>

      <div
        className={`grid grid-cols-1 ${showCarousel ? 'md:grid-cols-[45%_55%]' : 'md:grid-cols-1'} md:h-screen h-full`}
      >
        <div className='h-screen overflow-auto scrollbar-hide w-11/12 lg:w-3/5 mx-auto pt-6 lg:pt-12 flex flex-col justify-between pb-1 md:pb-2'>
          <div className='my-auto'>
            <img src={Logo} alt='Logo' className='mb-4 size-20 xl:mb-6' />
            {wrappedChildren}
            {isLoginOrSignup && (
              <>
                <LineForOrOption />
                <div className='flex flex-col items-center'>
                  <div className='flex flex-col md:flex-row justify-center w-full gap-2 mb-2'>
                    <Button
                      onClick={handleGoogleLogin}
                      className='text-xs font-semibold w-full h-10 border bg-white border-greyWhite text-black hover:bg-teleGrey'
                    >
                      <img src={GoogleIcon} alt='google' className='ml-1' />
                      {staticText.googleSignIn}
                    </Button>
                    <Button
                      onClick={handleFacebookLogin}
                      className='text-xs font-semibold w-full h-10 border bg-white border-greyWhite text-black hover:bg-teleGrey'
                    >
                      <img src={FacebookIcon} alt='facebook' className='ml-1' />
                      {staticText.facebookSignIn}
                    </Button>
                  </div>
                  {dynamicText}
                </div>
              </>
            )}
          </div>
          <Typography
            variant='md'
            className={`text-center w-full pt-8 pb-2 ${[PUBLIC_ROUTES.PRIVACY_POLICY, PUBLIC_ROUTES.TECHNICIAN_DETAILS].includes(location.pathname) ? 'hidden' : 'block'}`}
          >
            <span
              className='cursor-pointer hover:text-primary transition-colors'
              onClick={() => navigate(PUBLIC_ROUTES.PRIVACY_POLICY)}
            >
              {staticText.privacyPolicy}
            </span>
          </Typography>
        </div>
        {showCarousel && (
          <div className='md:flex flex-col h-full bg-slate-500 justify-between overflow-hidden hidden'>
            <CarouselPlugin />
          </div>
        )}
      </div>
    </>
  );
};

export default AuthWrapper;
