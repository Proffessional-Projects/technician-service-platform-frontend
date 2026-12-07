import React, { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import {
  ForgotPasswordEmailField,
  IOtpFields,
  IUser,
  OtpFieldsResponseType,
} from '@/@types/auth';
import { LOCAL_CONSTANT, MUTATION_STATUS } from '@/constants';
import { LOADING_TYPES } from '@/constants/auth';
import { useGenericMutation } from '@/hooks/useMutationData';
import { strings } from '@/locales';
import { PUBLIC_ROUTES } from '@/routes';
import { forgotPassword, verifyOtp } from '@/services/auth';
import { formatEmailAddress } from '@/utils/common';
import { setTokenToLS } from '@/utils/localstorage';

import EmailSection from '../components/EmailSection';
import AuthHeadingsAndDesc from '../components/HeadingAndDesc';
import OtpSection from '../components/OtpSection';

const ForgotPassword = () => {
  const staticText = strings.forgotPasswordEmailScreen;

  const navigate = useNavigate();
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [timer, setTimer] = useState(60);
  const [otpStep, setOtpStep] = useState(false);
  const [status, setStatus] = useState<MUTATION_STATUS | null>(null);
  const [loadingType, setLoadingType] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<ForgotPasswordEmailField>({
    mode: 'all',
    defaultValues: {
      email: '',
    },
  });

  const forgotPasswordMutation = useGenericMutation<
    ForgotPasswordEmailField,
    IUser | null
  >(forgotPassword, {
    onMutate: () => setLoadingType(LOADING_TYPES.FORGOT),
    onSuccess: (response, variable) => {
      setEmail(variable.email);
      if (response) {
        setTimer(60);
        setOtpStep(true); // Show OTP screen immediately
      }
    },
    onSettled: () => {
      setLoadingType('');
    },
  });

  const otpMutation = useGenericMutation<
    IOtpFields,
    OtpFieldsResponseType | null
  >(verifyOtp, {
    onMutate: () => setLoadingType(LOADING_TYPES.VERIFY),
    onSuccess: (response) => {
      if (response) {
        setTokenToLS(
          response.two_factor_token,
          LOCAL_CONSTANT.TWO_FACTOR_TOKEN,
        );
        setStatus(MUTATION_STATUS.SUCCESS);
        setTimeout(() => {
          navigate(PUBLIC_ROUTES.SET_NEW_PASSWORD);
        }, 1000);
        return;
      }
      setStatus(MUTATION_STATUS.ERROR);
    },
    onSettled: () => {
      setLoadingType('');
    },
  });

  const handleSubmitEmail: SubmitHandler<ForgotPasswordEmailField> = (data) => {
    forgotPasswordMutation.mutate(data);
  };

  const handleOtpSubmit = () => {
    otpMutation.mutate({ email, otp });
  };

  const handleResend = () => {
    forgotPasswordMutation.mutate({ email });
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
        desc={
          otpStep
            ? staticText.descWithEmail.replace(
                '{{emailAddress}}',
                formatEmailAddress(email),
              )
            : staticText.desc
        }
      />
      {otpStep ? (
        <OtpSection
          otp={otp}
          setOtp={setOtp}
          status={status}
          timer={timer}
          handleOtpSubmit={handleOtpSubmit}
          handleResend={handleResend}
          mutationStatus={forgotPasswordMutation.status}
          otpResendLoading={loadingType === LOADING_TYPES.FORGOT}
          otpSubmitLoading={loadingType === LOADING_TYPES.VERIFY}
        />
      ) : (
        <EmailSection
          control={control}
          errors={isSubmitted ? errors : {}}
          handleSubmit={handleSubmit(handleSubmitEmail)}
          isLoading={
            forgotPasswordMutation.status === MUTATION_STATUS.PENDING &&
            loadingType === LOADING_TYPES.FORGOT
          }
        />
      )}
    </>
  );
};

export default ForgotPassword;
