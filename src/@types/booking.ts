import { JOB_ACTION, URGENCY_LEVEL } from '@/constants';

import { IUser } from './auth';
import { IChat } from './chat';
import { IInvoiceData } from './invoice';

export enum SERVICE_CATEGORY {
  ENGINE = 'Engine',
  HYDRAULICS = 'Hydraulics',
  ELECTRICAL = 'Electrical',
  EMISSIONS = 'Emissions',
  PNEUMATIC = 'Pneumatic',
  WELDING = 'Welding',
}

export enum URGENCY {
  LOW = 'Low Priority',
  MEDIUM = 'Medium Priority',
  HIGH = 'High Priority',
  CRITICAL = 'Critical Priority',
  IMMEDIATE = 'Immediate Priority',
}

export enum BookingStatus {
  BOOKING_CANCELED = 'BOOKING_CANCELED',
  BOOKING_CREATED = 'BOOKING_CREATED',
  BOOKING_CONFIRMED = 'BOOKING_CONFIRMED',
  TECH_EN_ROUTE = 'TECH_EN_ROUTE',
  IN_PROGRESS = 'IN_PROGRESS',
  PENDING_PAYMENT = 'PENDING_PAYMENT',
  COMPLETED = 'COMPLETED',
}

export interface IAttachment {
  name: string;
  url: string;
}

export interface IAttachment {
  id?: string;
  name: string;
  url: string;
}

export interface ILocation {
  lat: number;
  lng: number;
  address?: string;
}

export interface ICountryStateCity {
  country: string;
  state: string;
  city: string;
}

export interface IBookingDetails extends ICountryStateCity {
  machineryType: string;
  repairIssue: string;
  notes: string;
  serviceCategory: SERVICE_CATEGORY;
  urgency: URGENCY_LEVEL;
  address: string;
  location: ILocation;
  attachment?: IAttachment[];
}

export interface ICustomer {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  fullName?: string;
  stripeCustomerId?: string;
  contact?: string;
  phoneNumber?: string;
  profileImage?: string;
  address?: string;
  user: IUser;
}

// Define the Technician type
export interface ITechnicianData extends ICountryStateCity {
  certificatesDocs: IAttachment[];
  experienceDocs: IAttachment[];
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  hourlyRate: number;
  verifiedByAdmin: boolean;
  skillSet: string[];
}

export interface ITechnician {
  fullName: string;
  id: string;
  phoneNumber: string;
  profileImage: string;
  skillSet?: string[];
  location: ILocation;
}

export interface IReviewPayload {
  bookingId?: string;
  rating: number;
  review: string;
}

export interface IReviewResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  rating: number;
  review: string;
  bookingId: string;
  technicianId: string;
}

export interface IBookingOffer {
  id: string;
  bookingId: string;
  location: ILocation;
  technicianId: string;
  price?: number;
  pricingType: 'HOURLY' | 'FIXED';
  hourlyRate?: number;
  note: string;
  status: string | null;
  arrivalDateTime: string;
  createdAt: string;
  updatedAt: string;
  technician: {
    user: {
      profile: {
        fullName: string;
        profileImage: string;
      };
    };
    averageRating: number;
    reviewCount: number;
  };
}

export interface IBookingResponse {
  length: number;
  id: string;
  readableId: string;
  bookingId?: string | null;
  createdAt: string;
  updatedAt: string;
  status: string;
  technicianNote: string;
  customerId: string;
  technicianId: string;
  cancelledBy: string | null;
  bookingDetails: IBookingDetails;
  customer: ICustomer;
  technician?: ITechnician;
  bookingInvoice?: IInvoiceData;
  review?: IReviewResponse;
  offers?: IBookingOffer[];
  chat?: IChat;
}

export interface ICreateBookingResponse {
  bookingDetails: IBookingDetails;
  id: string;
  createdAt: string;
  updatedAt: string;
  status: string;
  technicianNote: string;
  customerId: string;
  technicianId: null;
  cancelledBy: null;
}

export interface IAllBookingResponse {
  bookings: IBookingResponse[];
  total: number;
  limit: number;
  currentPage: number;
  totalPages: number;
}

export interface IReviewAndRating {
  review: string;
  rating: number;
  bookingId: string;
}

export interface IJobCompletedData {
  id: string | undefined;
  technicianProfileImage: string | undefined;
  technicianName: string | undefined;
  technicianId: string | undefined;
  service: string[] | undefined;
  contact: string | undefined;
  bookingDate: string | undefined;
  updatedAt: string | undefined;
  totalAmount: boolean | undefined;
  status: string | undefined;
  review?: IReviewResponse | undefined;
  bookingInvoice?: IInvoiceData;
}

export interface IBookingAllOffers {
  booking: IBookingResponse;
}

export interface BookingActionPayload {
  jobId: string;
  action: JOB_ACTION;
  location?: { lat: number; lng: number };
}

export interface BookingCancelPayload {
  id: string;
  reason: string;
  isCancel: boolean;
}
export interface CancelBookingDto {
  id: string;
  reason: string;
  isCancel?: boolean;
}
