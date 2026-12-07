/* eslint-disable max-lines */
/* eslint-disable no-nested-ternary */
import { useState } from 'react';
import toast from 'react-hot-toast';
import { CreditCard, Plus, Trash2 } from 'lucide-react';

import Loader from '@/components/Loader';
import { Button } from '@/components/ui/button';
import { useGenericMutation } from '@/hooks/useMutationData';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import {
  generateSetupIntentFn,
  getPaymentMethodsFn,
  removePaymentMethodFn,
} from '@/services/stripe';
import { useQueryClient } from '@tanstack/react-query';

import DeleteModal from './components/DeleteModal';
import CreditCardBrand from './CreditCardBrands';

const PaymentMethods: React.FC<{
  setClientSecret: (clientSecret: string) => void;
}> = ({ setClientSecret }) => {
  const staticText = strings.paymentMethods;
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [modal, setModal] = useState<boolean>(false);
  const queryClient = useQueryClient();

  const {
    data: paymentMethods,
    isLoading,
    isError,
  } = useGenericQuery(['getPaymentMethods'], getPaymentMethodsFn);

  // mutation for setup intent
  const { mutateAsync, isPending } = useGenericMutation(generateSetupIntentFn, {
    onError: (error) => {
      console.error('Setup Intent Error', error);
      toast.error('Failed to create setup intent');
    },
    onSuccess: (data) => setClientSecret(data.clientSecret),
  });

  const { mutate: removePaymentMethod, isPending: removeLoading } =
    useGenericMutation(removePaymentMethodFn, {
      mutationKey: ['removePaymentMethod'],
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ['getPaymentMethods'],
        });
        handleModal('close');
        toast.success('Payment method removed successfully');
      },
    });
  const handleModal = (action: 'open' | 'close', selectedCardId?: string) => {
    if (action === 'open') {
      setSelectedCard(selectedCardId || '');
      setModal(true);
    } else {
      setSelectedCard(null);
      setModal(false);
    }
  };
  const handlePaymentMethod = async () => {
    await mutateAsync({});
  };
  return (
    <div className='flex-1 bg-white rounded-xl overflow-hidden'>
      <div className='px-6 py-4 border-b flex items-center justify-between'>
        <h3 className='font-semibold'>{staticText.title}</h3>
        <Button
          onClick={handlePaymentMethod}
          disabled={isPending}
          className='flex items-center justify-center gap-2  py-2 px-4'
        >
          {isPending ? (
            staticText.loading.initiating
          ) : (
            <>
              <Plus size={18} />
              <span>{staticText.addNew}</span>
            </>
          )}
        </Button>
      </div>

      <div className='divide-y'>
        {isError ? (
          <div className='px-6 py-12 flex flex-col items-center justify-center text-center'>
            <div className='w-16 h-16 rounded-full bg-[#f0f0ff] flex items-center justify-center mb-4'>
              <CreditCard className='text-destructive' size={24} />
            </div>
            <h3 className='text-lg font-medium mb-2'>
              {staticText.error.message}
            </h3>
            <p className='text-[#667085] max-w-md mb-6'>
              {staticText.error.description}
            </p>
          </div>
        ) : isLoading ? (
          <div className='px-6 py-12 flex flex-col items-center justify-center text-center'>
            <CreditCard className='text-[#5932ea]' size={24} />
            <h3 className='text-lg font-medium mb-2'>
              {staticText.loading.message}
            </h3>
            <p className='text-[#667085] max-w-md mb-6'>
              {staticText.loading.wait}
            </p>
            <Loader color='#5932ea' />
          </div>
        ) : paymentMethods?.length === 0 ? (
          <div className='px-6 py-12 flex flex-col items-center justify-center text-center'>
            <div className='w-16 h-16 rounded-full bg-[#f0f0ff] flex items-center justify-center mb-4'>
              <CreditCard className='text-[#5932ea]' size={24} />
            </div>
            <h3 className='text-lg font-medium mb-2'>
              {staticText.emptyState.title}
            </h3>
            <p className='text-[#667085] max-w-md mb-6'>
              {staticText.emptyState.description}
            </p>
          </div>
        ) : (
          paymentMethods?.map((method) => (
            <div key={method.id} className='max-w-lg px-6 py-4'>
              <div className='flex items-start'>
                <div className='flex-1'>
                  <div className='flex items-center'>
                    <div className='w-12 h-8 bg-[#f0f0ff] rounded flex items-center justify-center mr-3'>
                      <CreditCardBrand brand={method.brand} />
                    </div>
                    <div>
                      <div className='flex items-center'>
                        <p className='font-medium'>{method.last4}</p>
                        {method.isPreferred && (
                          <span className='ml-2 px-2 py-0.5 bg-[#f0f0ff] text-[#5932ea] text-xs rounded-full'>
                            {staticText.default.default}
                          </span>
                        )}
                      </div>
                      <p className='text-sm text-[#667085]'>
                        {method.cardholder || ''} • Expires {method.expMonth}/
                        {method.expYear}
                      </p>
                    </div>
                  </div>
                </div>
                <div className='flex items-center gap-2'>
                  {!method.isPreferred && (
                    <button className='text-sm text-[#5932ea] hover:underline'>
                      {staticText.default.makeDefault}
                    </button>
                  )}
                  <Button
                    variant='ghost'
                    disabled={removeLoading}
                    onClick={() => handleModal('open', method.id)}
                    className='text-[#667085] hover:text-[#ef4444] p-2'
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <DeleteModal
        isDeletePending={removeLoading}
        isOpen={modal}
        setIsOpen={setModal}
        handleConfirm={() => selectedCard && removePaymentMethod(selectedCard)}
      />
    </div>
  );
};
export default PaymentMethods;
