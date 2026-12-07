import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import StatusModal from '@/components/StatusModal';
import { JOB_ACTION, MUTATION_STATUS } from '@/constants';
import { useGenericMutation } from '@/hooks/useMutationData';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';
import { acceptOffer } from '@/services/booking';
import { useQueryClient } from '@tanstack/react-query';
interface AcceptJobModalProps {
  bookingId: string;
  offerId: string;
  onClose: () => void;
}

const AcceptJobModal: React.FC<AcceptJobModalProps> = ({
  bookingId,
  offerId,
  onClose,
}) => {
  const [showSubmittedModal, setShowSubmittedModal] = useState(false);
  const staticText = strings.availableTechnicians.modals;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleTrackBooking = () => {
    navigate(ROUTES.TRACK_ORDER.replace(':id', bookingId));
  };

  const { mutate: submitOffer, isPending } = useGenericMutation(acceptOffer, {
    onSuccess: () => {
      setShowSubmittedModal(true);
      queryClient.invalidateQueries({
        queryKey: ['getBookingAllOffersById', bookingId],
      });
    },
  });

  const onSubmitRequest = () => {
    submitOffer({ offerId: offerId, action: JOB_ACTION.ACCEPT });
  };

  return (
    <>
      <StatusModal
        isOpen={!showSubmittedModal}
        heading={staticText.acceptOffer}
        description={staticText.acceptOfferDesc}
        primaryButtonText={staticText.no}
        secondaryButtonText={staticText.yes}
        onPrimaryAction={onClose}
        onSecondaryAction={onSubmitRequest}
        status={MUTATION_STATUS.SUCCESS}
        customClass='max-w-md w-full'
        loading={isPending}
      />

      {showSubmittedModal && (
        <StatusModal
          isOpen={true}
          heading={staticText.offerAccepted}
          description={staticText.offerAcceptedDesc}
          primaryButtonText={staticText.trackBooking}
          onPrimaryAction={handleTrackBooking}
          status={MUTATION_STATUS.SUCCESS}
          customClass='max-w-md w-full'
          secondaryButtonText=''
          onSecondaryAction={() => {}}
        />
      )}
    </>
  );
};

export default AcceptJobModal;
