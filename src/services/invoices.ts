import toast from 'react-hot-toast';

import { IAllInvoicesResponse, INVOICE_STATUS } from '@/@types/invoice';
import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';

export const getAllInvoices = async (
  page?: number,
  limit: number = 5,
  invoiceStatus?: INVOICE_STATUS | '',
  sorting: {
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  } = { sortBy: 'createdAt', sortOrder: 'desc' },
): Promise<IAllInvoicesResponse | null> => {
  const queryParams = new URLSearchParams({
    page: page?.toString() || '1',
    limit: limit.toString(),
    sortBy: sorting.sortBy,
    sortOrder: sorting.sortOrder,
  });
  if (invoiceStatus) {
    queryParams.append('invoiceStatus', invoiceStatus);
  }
  const response = await API.Get<IAllInvoicesResponse | null>(
    `${REST_SUB_URL.INVOICE_ALL}?${queryParams.toString()}`,
  );
  if (response.status === true && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getAllInvoicesForExport = () => {
  return getAllInvoices(1, 999999, '', {
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
};

// get request for download invoice pdf
export const downloadInvoiceFn = async (invoiceId: string) => {
  const response = await API.Get<{ pdfUrl: string }>(
    `${REST_SUB_URL.INVOICE_DOWNLOAD.replace('{id}', invoiceId)}`,
  );
  if (response.status === true && response.data) {
    window.open(response.data.pdfUrl, '_blank');
    toast.success(response.message);
    return null;
  }
  toast.error(response.message);
  return null;
};

export const resendInvoiceFn = async (invoiceId: string) => {
  const response = await API.Post<void, { message: string }>(
    REST_SUB_URL.INVOICE_RESEND.replace('{id}', invoiceId),
    undefined,
  );
  if (response.status === true) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response.message);
  throw new Error(response.message);
};
