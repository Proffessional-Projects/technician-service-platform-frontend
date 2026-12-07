import toast from 'react-hot-toast';

import {
  IBookingOfferPayload,
  ITechnicianJobs,
  OfferResponse,
} from '@/@types/availableJobs';
import {
  BookingActionPayload,
  BookingCancelPayload,
  CancelBookingDto,
  IAllBookingResponse,
  IBookingAllOffers,
  IBookingDetails,
  IBookingOffer,
  IBookingResponse,
  ICreateBookingResponse,
  IReviewPayload,
  IReviewResponse,
} from '@/@types/booking';
import { API } from '@/api/ApiInstance';
import { JOB_ACTION } from '@/constants';
import { REST_SUB_URL } from '@/constants/urls';

export const uploadFile = async (
  file: File,
): Promise<{ url: string; name: string } | null> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await API.Post<FormData, { url: string }>(
    REST_SUB_URL.UPLOAD_ATTACHMENTS,
    formData,
  );
  if (response.status && response.data) {
    toast.success(response.message);
    return {
      url: response.data.url,
      name: file.name,
    };
  }
  toast.error(response.message);
  return null;
};

export const createBooking = async (payload: {
  bookingDetails: IBookingDetails;
}): Promise<ICreateBookingResponse | null> => {
  const updatedAttachments = await Promise.all(
    (payload.bookingDetails.attachment || []).map(async (file) => {
      if (file instanceof File) {
        const uploadedData = await uploadFile(file);
        if (uploadedData) {
          return {
            name: uploadedData.name,
            url: uploadedData.url,
          };
        }
        return null;
      }
      return file;
    }),
  );

  payload.bookingDetails.attachment = updatedAttachments.filter(
    (attachment) => attachment !== null,
  );
  const response = await API.Post<
    { bookingDetails: IBookingDetails },
    ICreateBookingResponse
  >(REST_SUB_URL.BOOKING, { bookingDetails: payload.bookingDetails });

  if (response.status === true && response.data) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getAllBookings = async (
  page?: number,
  limit: number = 5,
  status?: string,
  sorting: {
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  } = { sortBy: 'createdAt', sortOrder: 'desc' },
): Promise<IAllBookingResponse | null> => {
  const queryParams = new URLSearchParams({
    page: page?.toString() || '1',
    limit: limit.toString(),
    sortBy: sorting.sortBy,
    sortOrder: sorting.sortOrder,
  });
  if (status) {
    queryParams.append('status', status);
  }
  const response = await API.Get<IAllBookingResponse | null>(
    `${REST_SUB_URL.BOOKING_ALL}?${queryParams.toString()}`,
  );
  if (response.status === true && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getTechnicianJobs = async (
  page?: number,
  limit: number = 5,
  sorting?: {
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  },
): Promise<ITechnicianJobs | null> => {
  const queryParams = new URLSearchParams({
    page: page?.toString() || '1',
    limit: limit.toString(),
  });
  if (sorting) {
    queryParams.append('sortBy', sorting.sortBy);
    queryParams.append('sortOrder', sorting.sortOrder);
  }
  const response = await API.Get<ITechnicianJobs | null>(
    `${REST_SUB_URL.TECHNICIAN_JOBS}?${queryParams.toString()}`,
  );
  if (response.status === true && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getBookingsById = async (
  id: string,
): Promise<IBookingResponse | null> => {
  const response = await API.Get<IBookingResponse>(
    `${REST_SUB_URL.BOOKING_ID}/${id}`,
  );
  if (response.status === true && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getBookingAllOffersById = async (
  id: string,
): Promise<IBookingAllOffers | null> => {
  const response = await API.Get<IBookingAllOffers>(
    `${REST_SUB_URL.BOOKING_ALL_OFFERS.replace('{id}', id)}`,
  );
  if (response.status === true && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const acceptOffer = async (payload: {
  offerId: string;
  action: JOB_ACTION.ACCEPT;
}): Promise<IBookingOffer | null> => {
  const response = await API.Post<
    { offerId: string; action: JOB_ACTION.ACCEPT },
    IBookingOffer
  >(REST_SUB_URL.BOOKING_OFFER_ACTION, payload);
  if (response.status === true && response.data) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const reviewTechnician = async (
  payload: IReviewPayload,
): Promise<IReviewResponse | boolean> => {
  const response = await API.Post<IReviewPayload, IReviewResponse>(
    REST_SUB_URL.REVIEW_BOOKINGS,
    payload,
  );
  if (response.status && response?.data) {
    // toast.success(response.message);
    return response?.data;
  }
  toast.error(response.message);
  return false;
};
export const bookingOffer = async (
  payload: IBookingOfferPayload,
): Promise<OfferResponse | null> => {
  const response = await API.Post<IBookingOfferPayload, OfferResponse>(
    REST_SUB_URL.BOOKING_OFFERS,
    payload,
  );
  if (response.status === true && response.data) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getBookingsOffersById = async (
  bookingId: string,
): Promise<IBookingResponse | null> => {
  const response = await API.Get<IBookingResponse>(
    REST_SUB_URL.BOOKING_OFFER_ID.replace('{offerId}', bookingId),
  );
  if (response.status === true && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getBookingOffers = async (
  page?: number,
  limit: number = 5,
  sorting?: {
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  },
): Promise<IAllBookingResponse | null> => {
  const queryParams = new URLSearchParams({
    page: page?.toString() || '1',
    limit: limit.toString(),
  });
  if (sorting) {
    queryParams.append('sortBy', sorting.sortBy);
    queryParams.append('sortOrder', sorting.sortOrder);
  }
  const response = await API.Get<IAllBookingResponse | null>(
    `${REST_SUB_URL.BOOKING_OFFERS_REQUESTED}?${queryParams.toString()}`,
  );
  if (response.status === true && response.data) {
    return response.data;
  }
  return null;
};

export const BookingActions = async (
  payload: BookingActionPayload,
): Promise<BookingActionPayload | null> => {
  const response = await API.Post<BookingActionPayload, BookingActionPayload>(
    REST_SUB_URL.BOOKING_ACTION,
    payload,
  );
  if (response.status && response.data) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response?.message);
  return null;
};

export const BookingCancel = async (
  payload: BookingCancelPayload,
): Promise<BookingCancelPayload | null> => {
  const response = await API.Patch<BookingCancelPayload, null>(
    `${REST_SUB_URL.BOOKING_CANCEL}`,
    payload,
  );
  if (response.status) {
    toast.success(response.message);
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const cancelBooking = async (
  data: CancelBookingDto,
): Promise<unknown | null> => {
  const response = await API.Patch<CancelBookingDto, unknown>(
    `${REST_SUB_URL.BOOKING_CANCEL}`,
    data,
  );

  if (response.status && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getAllBookingsForExport = () => {
  return getAllBookings(1, 999999, '', {
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
};
