/* eslint-disable camelcase */
import { useState } from 'react';
import { X } from 'lucide-react';

import {
  PaymentElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';

import { Dialog, DialogContent } from '../ui/dialog';
import { ScrollArea } from '../ui/scrollArea';

interface AddPaymentMethodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPaymentMethod: () => void;
}

export function AddPaymentMethodModal({
  isOpen,
  onClose,
  onAddPaymentMethod,
}: AddPaymentMethodModalProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();
    setError(null);

    if (!stripe || !elements) {
      setError('stripe.js has not loaded yet');
      return;
    }

    setProcessing(true);
    const { error } = await stripe.confirmSetup({
      // `Elements` instance that was used to create the Payment Element
      elements,
      redirect: 'if_required',
      confirmParams: {
        payment_method_data: {
          allow_redisplay: 'always',
        },
        return_url: `${process.env.REACT_APP_CLIENT_URL}/settings/manage-payment-method?success=true`,
      },
    });
    if (error) {
      // This point will only be reached if there is an immediate error when
      // confirming the payment. Show error to your customer (for example, payment
      // details incomplete)
      console.error('confirm setup error: ', error);
      setError(error.message || 'An error occurred');
    } else {
      // Your customer will be redirected to your `return_url`. For some payment
      // methods like iDEAL, your customer will be redirected to an intermediate
      // site first to authorize the payment, then redirected to the `return_url`.
    }
    setProcessing(false);
    onAddPaymentMethod();
  };

  if (!isOpen) return null;
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='w-full max-w-xl rounded-xl sm:rounded-xl'>
        <div className='flex items-center justify-between p-4 border-b'>
          <h3 className='text-lg font-semibold'>Add Payment Method</h3>
          <button
            onClick={onClose}
            className='text-[#667085] hover:text-[#344054]'
          >
            <X size={20} />
          </button>
        </div>
        <form
          onSubmit={handleSubmit}
          className='p-6 space-y-4 w-screen max-w-lg'
        >
          <ScrollArea className='h-[512px] '>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-[#344054]'>
                Card Information
              </label>
              <div className='border rounded-lg p-3'>
                <PaymentElement />
              </div>
            </div>
          </ScrollArea>
          {error && <div className='text-sm text-red-600'>{error}</div>}

          <div className='pt-4'>
            <button
              type='submit'
              disabled={!stripe || processing}
              className='w-full bg-[#5932ea] text-white py-2 px-4 rounded-lg hover:bg-[#4a29c4] transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {processing ? 'Processing...' : 'Submit'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
