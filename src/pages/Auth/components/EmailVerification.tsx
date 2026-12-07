import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

import { EmailField, ILoginResponse, IOtpFields, IUser } from '@/@types/auth';
import { LOCAL_CONSTANT, MUTATION_STATUS, USER_TYPE } from '@/constants';
import { LOADING_TYPES } from '@/constants/auth';
import { useGenericMutation } from '@/hooks/useMutationData';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { PUBLIC_ROUTES, ROUTES } from '@/routes';
import { resentEmailVerificationOtp, verifyEmail } from '@/services/auth';
import { formatEmailAddress } from '@/utils/common';
import {
  getEmailFromLS,
  setTokenToLS,
  setUserDetailToLS,
} from '@/utils/localstorage';

import AuthHeadingsAndDesc from '../components/HeadingAndDesc';
import OtpSection from '../components/OtpSection';

const EmailVerification = () => {
  const staticText = strings.verifyEmailScreen;

  const navigate = useNavigate();
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState<string>('');
  const [timer, setTimer] = useState(60);
  const [status, setStatus] = useState<MUTATION_STATUS | null>(null);
  const { setAuth } = useAuth();
  const [loadingType, setLoadingType] = useState('');

  useEffect(() => {
    const storedEmail = getEmailFromLS();
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  const resendOtp = useGenericMutation<IOtpFields, EmailField | null>(
    resentEmailVerificationOtp,
    {
      onMutate: () => setLoadingType(LOADING_TYPES.RESEND_OTP),
      onSuccess: (response) => {
        if (response) {
          setTimer(60);
          setOtp('');
        }
      },
      onSettled: () => {
        setLoadingType('');
      },
    },
  );

  const otpMutation = useGenericMutation<IOtpFields, ILoginResponse | null>(
    verifyEmail,
    {
      onMutate: () => setLoadingType(LOADING_TYPES.VERIFY),
      onSuccess: (response) => {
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
      },
      onSettled: () => {
        setLoadingType('');
      },
    },
  );

  const handleOtpSubmit = () => {
    otpMutation.mutate({ email, otp });
  };

  const handleResend = () => {
    resendOtp.mutate({ email, otp });
    setOtp('');
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (timer > 0) {
      intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [timer]);

  useEffect(() => {
    if (status) setStatus(null);
  }, [otp.length]);

  return (
    <>
      <AuthHeadingsAndDesc
        title={staticText.title}
        desc={staticText.descWithEmail.replace(
          '{{emailAddress}}',
          formatEmailAddress(email),
        )}
      />
      <OtpSection
        otp={otp}
        setOtp={setOtp}
        status={status}
        timer={timer}
        handleOtpSubmit={handleOtpSubmit}
        handleResend={handleResend}
        otpSubmitLoading={loadingType === LOADING_TYPES.VERIFY}
        otpResendLoading={loadingType === LOADING_TYPES.RESEND_OTP}
        mutationStatus={resendOtp.status}
      />
    </>
  );
};

export default EmailVerification;
