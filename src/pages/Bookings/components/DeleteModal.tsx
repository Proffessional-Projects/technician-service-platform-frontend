import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { AiOutlineClose } from 'react-icons/ai';

import CustomModal from '@/components/CustomModal';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { useInvalidateQueries } from '@/hooks/useInvalidateQueries';
import { useGenericMutation } from '@/hooks/useMutationData';
import { strings } from '@/locales'; // Import localization
import { cancelBooking } from '@/services/booking';

interface CancelModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  bookingId: string;
  refetch: () => void;
}

const DeleteModal: React.FC<CancelModalProps> = ({
  isOpen,
  setIsOpen,
  bookingId,
  refetch,
}) => {
  const [loadingType, setLoadingType] = useState<'cancel' | 'offers' | null>(
    null,
  );
  const { invalidateBookings } = useInvalidateQueries();

  const staticText = strings.trackOrder; // Access localized strings

  const cancelMutation = useGenericMutation<
    { id: string; reason: string; isCancel?: boolean },
    unknown
  >(cancelBooking, {
    onSuccess: (response, variables) => {
      if (response) {
        toast.success(
          variables.isCancel
            ? staticText.cancelSuccess
            : staticText.moreOffersSuccess,
        );
        invalidateBookings();
        refetch();
        setIsOpen(false);
      }
      setLoadingType(null);
    },
  });

  const handleCancel = (isCancel: boolean | undefined) => {
    if (!bookingId) return;
    setLoadingType(isCancel ? 'cancel' : 'offers');

    cancelMutation.mutate({
      id: bookingId,
      reason: staticText.cancelReason, // Use localized reason
      isCancel,
    });
  };

  return (
    <CustomModal
      customStyle='fixed inset-0 flex items-center justify-center z-50"'
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    >
      <div className='relative flex flex-col items-center gap-4 p-6'>
        {/* Close Button */}
        <button
          className='absolute top-2 right-2 text-gray-500 hover:text-black'
          onClick={() => setIsOpen(false)}
        >
          <AiOutlineClose size={20} />
        </button>

        <Typography variant='md' className='text-black font-semibold'>
          {staticText.cancelConfirmation}
        </Typography>
        <Typography variant='sm' className='text-gray-600 text-center'>
          {staticText.cancelPrompt}
        </Typography>

        <div className='flex gap-4'>
          <Button
            variant='destructive'
            disabled={loadingType === 'cancel'}
            onClick={() => handleCancel(true)}
          >
            {loadingType === 'cancel'
              ? staticText.processing
              : staticText.cancelBooking}
          </Button>
          <Button
            variant='outline'
            disabled={loadingType === 'offers'}
            onClick={() => handleCancel(false)}
          >
            {loadingType === 'offers'
              ? staticText.processing
              : staticText.moreOffers}
          </Button>
        </div>
      </div>
    </CustomModal>
  );
};

export default DeleteModal;
