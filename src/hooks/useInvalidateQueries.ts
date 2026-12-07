import { useQueryClient } from '@tanstack/react-query';

export const QUERY_KEYS = {
  ALL_BOOKINGS: ['getAllBookings'],
  USER_PROFILE: ['getUserProfile'],
  TECHNICIAN_JOBS: ['getTechnicianJobs'],
  TECHNICIAN_JOB_DETAILS: ['getTechnicianJobDetails'],
  BOOKING_OFFERS: ['getBookingOffers'],
  ALL_ACCEPTED_BOOKINGS: ['getAllAcceptedBookings'],
  // Add other query keys here
} as const;

export const useInvalidateQueries = () => {
  const queryClient = useQueryClient();

  const invalidateBookings = () => {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.ALL_BOOKINGS,
      exact: false,
    });
  };

  const invalidateUserProfile = () => {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.USER_PROFILE,
      exact: false,
    });
  };

  const invalidateTechnicianJobs = () => {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.TECHNICIAN_JOBS,
      exact: false,
    });
  };

  const invalidateBookingOffers = () => {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.BOOKING_OFFERS,
      exact: false,
    });
  };

  const invalidateAllAcceptedBookings = () => {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.ALL_ACCEPTED_BOOKINGS,
      exact: false,
    });
  };
  // Add more invalidation methods as needed

  return {
    invalidateBookings,
    invalidateUserProfile,
    invalidateTechnicianJobs,
    invalidateBookingOffers,
    invalidateAllAcceptedBookings,
    // Return other invalidation methods
  };
};
