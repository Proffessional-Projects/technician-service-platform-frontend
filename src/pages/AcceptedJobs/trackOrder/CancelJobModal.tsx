import React, { useState } from 'react';

import StatusModal from '@/components/StatusModal';
import { Textarea } from '@/components/ui/textarea';
import { MUTATION_STATUS } from '@/constants';
import { useInvalidateQueries } from '@/hooks/useInvalidateQueries';
import { strings } from '@/locales';
import { BookingCancel } from '@/services/booking';

interface CancelJobModalProps {
  isOpen: boolean;
  onClose: (status?: boolean) => void;
  jobId: string;
}

const CancelJobModal: React.FC<CancelJobModalProps> = ({
  isOpen,
  onClose,
  jobId,
}) => {
  const staticText = strings.acceptedJobs;
  const [reason, setReason] = useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const { invalidateBookings } = useInvalidateQueries();

  const handleCancelJob = async () => {
    setIsLoading(true);
    const response = await BookingCancel({
      id: jobId,
      reason,
      isCancel: true,
    });
    if (response) {
      invalidateBookings();
      onClose(true);
    }
    setIsLoading(false);
  };

  return (
    <StatusModal
      isOpen={isOpen}
      heading={staticText.cancelJob}
      description={staticText.cancelJobDesc}
      primaryButtonText={staticText.no}
      secondaryButtonText={staticText.yes}
      onPrimaryAction={onClose}
      onSecondaryAction={handleCancelJob}
      status={MUTATION_STATUS.ERROR}
      customClass='max-w-md w-full'
      loading={isLoading}
    >
      <div className='p-4 flex flex-col gap-4'>
        <Textarea
          title={staticText.reason}
          placeholder={staticText.reasonPlaceholder}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          name={'reason'}
          maxLength={300}
          rows={2}
        />
      </div>
    </StatusModal>
  );
};

export default CancelJobModal;
