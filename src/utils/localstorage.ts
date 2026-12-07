import { ISignupRequest, IUser } from '@/@types/auth';
import { LOCAL_CONSTANT } from '@/constants';

import { JSONParse } from './jsonparse';

// set user and token to localstorage
export const setTokenToLS = (
  token: string,
  type: string = LOCAL_CONSTANT.USER_TOKEN,
) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(type, JSON.stringify(token));
  }
};

export const setTechnicianSignupToLS = (response?: ISignupRequest | null) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(LOCAL_CONSTANT.TECHNICIAN, JSON.stringify(response));
  }
};

export const setUserDetailToLS = (user?: IUser | null) => {
  console.log('setting local storage: ', user);
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(LOCAL_CONSTANT.USER, JSON.stringify(user));
  }
};

export const setEmailToLS = (email: string) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(LOCAL_CONSTANT.EMAIL, email);
  }
};

// get user and token to localstorage
export const getAuthTokenFromLS = (
  type: string = LOCAL_CONSTANT.USER_TOKEN,
) => {
  if (typeof localStorage !== 'undefined') {
    return JSONParse(localStorage.getItem(type) as string);
  }
  return null;
};

export const getTechnicianSignupFromLS = () => {
  if (typeof localStorage !== 'undefined') {
    return JSONParse(localStorage.getItem(LOCAL_CONSTANT.TECHNICIAN) as string);
  }
  return null;
};

export const getUserDetailsFromLS = () => {
  if (typeof localStorage !== 'undefined') {
    return JSONParse(localStorage.getItem(LOCAL_CONSTANT.USER) as string);
  }
  return null;
};

export const getEmailFromLS = () => {
  if (typeof localStorage !== 'undefined') {
    return localStorage.getItem(LOCAL_CONSTANT.EMAIL) as string;
  }
  return null;
};

export const getAuthToken = () => {
  const token =
    getAuthTokenFromLS() ||
    getAuthTokenFromLS(LOCAL_CONSTANT.TWO_FACTOR_TOKEN) ||
    getAuthTokenFromLS(LOCAL_CONSTANT.ONBOARDING_TOKEN);
  return token || '';
};

export const removeEmailFromLS = () => {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(LOCAL_CONSTANT.EMAIL);
  }
};

export const removeTokenFromLS = (type: string = LOCAL_CONSTANT.USER_TOKEN) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(type);
  }
};

// clear storage
export const clearStorage = () => {
  localStorage.clear();
  sessionStorage.clear();
};
