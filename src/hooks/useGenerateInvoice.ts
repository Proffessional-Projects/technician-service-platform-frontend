import toast from 'react-hot-toast';
import { AxiosError } from 'axios';

import { generateInvoiceFn, IGenerateInvoice } from '@/services/stripe';

import { useGenericMutation } from './useMutationData';

const useGenerateInvoice = () =>
  useGenericMutation((data: IGenerateInvoice) => generateInvoiceFn(data), {
    onSuccess: () => {
      toast.success('Invoice generated successfully!');
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError;
      toast.error(axiosError.message);
    },
  });

export default useGenerateInvoice;
