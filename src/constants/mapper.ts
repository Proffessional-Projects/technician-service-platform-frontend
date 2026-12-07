import { IInvoiceData } from '@/@types/invoice';

export const INVOICE_DATA_MAP: Record<string, keyof IInvoiceData | string> = {
  invID: 'id',
  customerName: 'booking.customer.fullName',
  technicianName: 'booking.technician.fullName',
  amount: 'total',
  status: 'invoiceStatus',
  paymentMethod: 'id',
  dueDate: 'dueDate',
  invoiceNumber: 'invoiceNumber',
  stripeInvoiceId: 'stripeInvoiceId',
};

export const INVOICE_DATA_NAME_MAP: Record<string, string> = {
  invID: 'Invoice ID',
  customerName: 'Customer Name',
  technicianName: 'Technician Name',
  amount: 'Amount',
  status: 'Status',
  paymentMethod: 'Payment Method',
  dueDate: 'Due Date',
  invoiceNumber: 'Invoice Number',
  stripeInvoiceId: 'Stripe Invoice ID',
};

// Field to path mapping for different entities
export const DATA_PATH_MAP = {
  invoice: {
    invID: 'id',
    customerName: 'booking.customer.fullName',
    technicianName: 'booking.technician.fullName',
    amount: 'total',
    status: 'invoiceStatus',
    paymentMethod: 'id',
    dueDate: 'dueDate',
    invoiceNumber: 'invoiceNumber',
    stripeInvoiceId: 'stripeInvoiceId',
  },
  user: {
    name: 'name',
    email: 'email',
    status: 'status',
    jobs: 'jobs',
    ratings: 'ratings',
    role: 'role',
    createdAt: 'createdAt',
  },
  job: {
    jobID: 'readableId',
    technicianName: 'technician.fullName',
    customerName: 'customer.fullName',
    urgency: 'bookingDetails.urgency',
    location: 'bookingDetails.address',
    createdDate: 'createdAt',
    status: 'status',
  },
} as const;

// Display names for CSV headers
export const DATA_HEADER_MAP = {
  invoice: {
    invID: 'Invoice ID',
    customerName: 'Customer Name',
    technicianName: 'Technician Name',
    amount: 'Amount',
    status: 'Status',
    paymentMethod: 'Payment Method',
    dueDate: 'Due Date',
    invoiceNumber: 'Invoice Number',
    stripeInvoiceId: 'Stripe Invoice ID',
  },
  user: {
    name: 'Name',
    email: 'Email',
    status: 'Status',
    jobs: 'Total Jobs',
    ratings: 'Rating',
    role: 'Role',
    createdAt: 'Created Date',
  },
  job: {
    jobID: 'Job ID',
    technicianName: 'Technician Name',
    customerName: 'Customer Name',
    urgency: 'Urgency',
    createdDate: 'Created Date',
    status: 'Status',
    location: 'Location',
  },
} as const;

export type EntityType = keyof typeof DATA_PATH_MAP;
