import { IBookingResponse } from './booking';

export interface ITechnicianJobs {
  availableJobs: IBookingResponse[];
  total: number;
  limit: number;
  currentPage: number;
  totalPages: number;
}

export const enum AVAILABLE_JOB_MODAL {
  OFFER = 'offer',
  DECLINE = 'decline',
  DECLINED = 'declined',
}

export enum AVAILABLE_JOBS {
  ALL = 'all',
  REQUESTED = 'requested',
}

export enum PRICING_TYPE {
  HOURLY = 'HOURLY',
  FIXED = 'FIXED',
}

export interface IBookingOfferPayload {
  bookingId: string;
  pricingType: PRICING_TYPE;
  hourlyRate?: number;
  price?: number;
  note?: string;
  arrivalDateTime: string;
}

export interface Offer {
  id: string;
  bookingId: string;
  technicianId: string;
  price: number;
  note: string;
  status: string | null;
  arrivalDateTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface OfferResponse {
  data: {
    offer: Offer;
  };
  status: number;
  message: string;
}
