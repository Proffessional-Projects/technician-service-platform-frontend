import { SKILL_SET, USER_PROVIDER, USER_ROLE, USER_TYPE } from '@/constants';

import { ITechnicianData } from './booking';
import { INameable, IPreferences } from './index';

export interface IUserProfile {
  id?: string;
  fullName: string;
  profileImage?: string | null;
  userRole?: USER_ROLE;
}

export interface IConnectedAccount {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  userId?: string;
  email?: string;
  connectedAccountId: string;
  onBoardingComplete: boolean;
}

interface IAddress {
  streetAddress: string;
  apartmentSuite: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
export interface ITaxInformation {
  id: string;
  address: IAddress;
  taxId?: string;
  taxIdType?: string;
  businessName: string;
}
export interface IUser extends IResponse {
  createdAt?: string;
  email: string;
  isEmailVerified?: boolean;
  role: USER_TYPE | USER_ROLE;
  provider?: USER_PROVIDER;
  updatedAt?: string;
  id?: string;
  profileImage?: string | File | IAttachment | null;
  phoneNumber?: string;
  companyName?: string;
  name?: string | INameable;
  authProvider: string;
  verified: boolean;
  password?: string;
  profile?: IUserProfile;
  ConnectedAccount?: IConnectedAccount;
  technician?: ITechnicianData;
  settings?: IPreferences;
  taxInformation?: ITaxInformation | null;
  isSuspended?: boolean;
  suspendedAt?: string;
  suspendedBy?: string;
  suspensionReason?: string;
}
export interface ISignInFields {
  email: string;
  password: string;
}

export interface IAttachment {
  id: string;
  src: string;
  type: AttachmentType;
  name?: string;
  sizeInBytes?: number;
  url: string;
}

export interface ICertifications {
  name: string;
  url: string;
}

export interface ITechnicianOnboardingResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  verifiedByAdmin: boolean;
  skillSet: SKILL_SET[];
  certificatesDocs: ICertifications[];
  experienceDocs: ICertifications[];
}
export interface ITechnicianOnboardingPayload {
  skillSet: SKILL_SET[];
  certificatesDocs: ICertifications[];
  experienceDocs: ICertifications[];
  profileImage: string;
  country: string;
  state: string;
  city: string;
}
export interface ISignUpFields extends IUser {
  role: USER_ROLE;
  email: string;
  phoneNumber: string;
  password: string;
  skillSet?: SKILL_SET[];
  certificate?: ICertifications[];
  experience?: ICertifications[];
  fullName: string;
}
export interface ILoginRequest {
  email: string;
  password: string;
}
export interface ISignupRequest {
  email: string;
  password: string;
  role: USER_ROLE;
  phoneNumber: string;
}
export interface IResponse {
  accessToken: string;
  data: IUser;
  status: number | boolean;
  message: string;
}

export interface IToken {
  accessToken: string;
  refreshToken: string;
}
export interface ILoginResponse {
  user: IUser;
  token: IToken;
}
export interface loggedInUserType {
  token: string;
  user: IUser;
}

export interface IGoogleLoginResponse {
  accessToken: boolean;
  user: IUser;
  status: number | boolean;
  message: string;
}
export interface ISignupResponse extends IUser {
  accessToken: string;
  user: IUser;
  status: number;
  message: string;
}

export type ApiResponse<T> = {
  status: number;
  data: T | IUser;
  message: string;
};

export type IResetPasswordFields = {
  password: string;
};

export interface ISetNewPasswordFields {
  password: string;
  reEnterPassword: string;
}

export type OtpFieldsResponseType = {
  two_factor_token: string;
};

export type EmailVerificationType = {
  token: string;
  email: string;
};

export type EmailField = {
  email: string;
};

export type ForgotPasswordEmailField = EmailField;

export type ResponseData = {
  [key: string]: unknown;
};

export interface IOtpFields {
  email: string;
  otp: string;
}

export enum AttachmentType {
  Image = 'image',
  Pdf = 'pdf',
}

export interface IEditUser extends Partial<IUser> {
  profileImage?: string | File | null;
  fullName: string;
  phoneNumber: string;
  technician?: ITechnicianData;
}

export enum Providers {
  LOCAL = 'LOCAL',
  GOOGLE = 'GOOGLE',
  FACEBOOK = 'FACEBOOK',
}

export type ExpressSessionDataType = {
  url: string;
};

export type ExpressCreateAccountDataType = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  connectedAccountId: string;
  onBoardingComplete: boolean;
  userId: string;
};

export interface IUserTableData {
  user: IUser;
  total?: number;
  limit?: number;
  currentPage?: number;
  totalPages?: number;
}
