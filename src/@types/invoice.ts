import { ILineItem } from '@/services/stripe';

import { IBookingResponse } from './booking';

export enum INVOICE_STATUS {
  PENDING = 'PENDING',
  OVER_DUE = 'OVER_DUE',
  PAID = 'PAID',
  FAILED = 'FAILED',
}

export interface IInvoiceData {
  id: string;
  readableId: string;
  createdAt: Date;
  updatedAt: Date;
  currency: string;
  invoiceStatus: INVOICE_STATUS;
  invoiceNumber: string;
  stripeInvoiceId: string;
  dueDate: string;
  tax?: number;
  invoiceUrl?: string;
  applicationFee: number;
  total: number;
  bookingId: string;
  lineItems: ILineItem[];
  booking: IBookingResponse;
}
export interface IAllInvoicesResponse {
  invoices: IInvoiceData[];
  total: number;
  limit: number;
  currentPage: number;
  totalPages: number;
}

export interface PaymentMethod {
  id: string;
  brand: string;
  last4: string;
  expMonth: string;
  expYear: string;
  isDefault: boolean;
}

export interface TaxInfo {
  businessName: string;
  taxId?: string;
  taxIdType?: string;
  address: {
    streetAddress: string;
    apartmentSuite?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}
