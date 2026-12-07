import { resendInvoiceFn } from '@/services/invoices';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useResendInvoice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invoiceId: string) => resendInvoiceFn(invoiceId),
    onSuccess: () => {
      // Invalidate the invoice list query to refresh the data
      queryClient.invalidateQueries({ queryKey: ['getAllInvoices'] });
    },
  });
};
