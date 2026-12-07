import toast from 'react-hot-toast';

import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';
import { strings } from '@/locales';

import {
  EmailField,
  ForgotPasswordEmailField,
  IGoogleLoginResponse,
  ILoginRequest,
  ILoginResponse,
  IOtpFields,
  IResetPasswordFields,
  ISignupRequest,
  ISignupResponse,
  IUser,
  OtpFieldsResponseType,
  ResponseData,
} from '../@types/auth';

export const BASE_URL = process.env.REACT_APP_BASE_URL || '';

export const signup = async (
  payload: ISignupRequest,
): Promise<ISignupResponse | null> => {
  const response = await API.Post<ISignupRequest, ISignupResponse>(
    REST_SUB_URL.SIGN_UP,
    payload,
  );
  if (response.status && response?.data) {
    toast.success(response.message);
    return response?.data;
  }
  toast.error(response.message);
  return null;
};

export const login = async (
  payload: ILoginRequest,
): Promise<ILoginResponse | null> => {
  const response = await API.Post<ILoginRequest, ILoginResponse>(
    REST_SUB_URL.LOGIN,
    payload,
  );
  if (response.status && response?.data) {
    return response?.data;
  }
  toast.error(response.message);
  return null;
};

export const resentEmailVerificationOtp = async (
  payload: EmailField,
): Promise<IUser | null> => {
  const response = await API.Post<EmailField, IUser>(
    REST_SUB_URL.RESENT_SIGNUP_OTP,
    payload,
  );
  if (response.status && response?.data) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const forgotPassword = async (
  payload: ForgotPasswordEmailField,
): Promise<IUser | null> => {
  const response = await API.Post<ForgotPasswordEmailField, IUser>(
    REST_SUB_URL.FORGOT_PASSWORD,
    payload,
  );
  if (response.status && response?.data) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const verifyOtp = async (
  payload: IOtpFields,
): Promise<OtpFieldsResponseType | null> => {
  const response = await API.Post<IOtpFields, OtpFieldsResponseType>(
    REST_SUB_URL.VERIFY_OTP,
    payload,
  );
  if (response.status && response?.data) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const verifyEmail = async (
  payload: IOtpFields,
): Promise<ILoginResponse | null> => {
  const response = await API.Post<IOtpFields, ILoginResponse>(
    REST_SUB_URL.VERIFY_EMAIL,
    payload,
  );
  if (response.status && response?.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const resetPassword = async (
  payload: IResetPasswordFields,
): Promise<ResponseData | null> => {
  const response = await API.Post<IResetPasswordFields, ResponseData>(
    REST_SUB_URL.RESET_PASSWORD,
    payload,
  );
  if (response.status) {
    toast.success(response.message);
    return response.data;
  }
  // toast.error(response.message);
  return null;
};

export const googleLogin = (role: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const googleLoginUrl = `${BASE_URL}${REST_SUB_URL.GOOGLE_LOGIN}?role=${encodeURIComponent(role)}`;

    const loginWindow = window.open(
      googleLoginUrl,
      '_self',
      'width=600,height=600',
    );

    if (!loginWindow) {
      toast.error(strings.errors.commonError.required);
      resolve(false);
    } else {
      resolve(true);
    }
  });
};

export const googleRedirect = async (): Promise<
  IGoogleLoginResponse | boolean
> => {
  const response = await API.Get<IGoogleLoginResponse>(
    `${REST_SUB_URL.GOOGLE_REDIRECT}`,
  );

  if (response.status && response?.data) {
    return response.data;
  }

  toast.error(response.message);
  return false;
};

export const verifyGoogleLogin = async (
  accessToken: string,
): Promise<ILoginResponse | null> => {
  const response = await API.Post<{ accessToken: string }, ILoginResponse>(
    REST_SUB_URL.VERIFY_GOOGLE,
    { accessToken },
  );

  if (response.status && response?.data) {
    return response?.data;
  }

  toast.error(response.message);
  return null;
};

export const facebookLogin = (role: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const facebookLoginUrl = `${BASE_URL}${REST_SUB_URL.FACEBOOK_LOGIN}?role=${encodeURIComponent(role)}`;

    const loginWindow = window.open(
      facebookLoginUrl,
      '_self',
      'width=600,height=600',
    );

    if (!loginWindow) {
      toast.error(strings.errors.commonError.required);
      resolve(false);
    } else {
      resolve(true);
    }
  });
};

export const verifyFacebookLogin = async (
  accessToken: string,
): Promise<ILoginResponse | null> => {
  const response = await API.Post<{ accessToken: string }, ILoginResponse>(
    REST_SUB_URL.VERIFY_FACEBOOK,
    { accessToken },
  );

  if (response.status && response?.data) {
    return response?.data;
  }
  toast.error(response.message);
  return null;
};
