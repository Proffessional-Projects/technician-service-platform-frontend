import { BookingActions } from '@/services/booking';
import {
  useMutation,
  UseMutationOptions,
  useQueryClient,
} from '@tanstack/react-query';

export const useGenericMutation = <T, U>(
  mutationFn: (data: T) => Promise<U>,
  options?: Omit<UseMutationOptions<U, unknown, T>, 'mutationFn'>,
) => {
  return useMutation({
    mutationFn: mutationFn,
    ...options,
  });
};

export const useBookingAction = (
  bookingId: string,
  invalidateQueryKeys: string[],
) => {
  const queryClient = useQueryClient();
  return useGenericMutation(BookingActions, {
    mutationKey: ['bookingAction', bookingId],
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: invalidateQueryKeys,
        exact: false,
      });
    },
  });
};
