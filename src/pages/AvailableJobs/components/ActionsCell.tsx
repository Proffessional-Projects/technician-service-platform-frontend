import React, { useCallback, useState } from 'react';
import { BsCheckCircle, BsXCircle } from 'react-icons/bs';

import { AVAILABLE_JOB_MODAL } from '@/@types/availableJobs';
import TooltipComponent from '@/components/Tooltip';
import { Button } from '@/components/ui/button';
import { BUTTON_VARIANT, JOB_ACTION } from '@/constants';
import { useInvalidateQueries } from '@/hooks/useInvalidateQueries';
import { useBookingAction } from '@/hooks/useMutationData';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';

import JobModal from './JobModal';

const { offer, decline } = strings.availableJobs.tableData;

interface ButtonWithIconProps {
  icon: React.ReactNode;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: BUTTON_VARIANT;
  styleType: AVAILABLE_JOB_MODAL;
  disabled?: boolean;
}

export const ButtonWithIcon: React.FC<ButtonWithIconProps> = ({
  icon,
  onClick,
  variant = BUTTON_VARIANT.DEFAULT,
  styleType,
  disabled = false,
}) => {
  const baseStyles =
    'rounded-full w-10 h-10 flex gap-1 justify-center items-center text-white border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const styleClasses =
    styleType === AVAILABLE_JOB_MODAL.OFFER
      ? 'bg-primary/20 text-primary hover:bg-primary/30 disabled:hover:bg-primary/20'
      : 'bg-tomatoRed/20 text-tomatoRed hover:bg-tomatoRed/30';

  return (
    <Button
      variant={variant}
      className={cn(baseStyles, styleClasses)}
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
    </Button>
  );
};

const ActionsCell: React.FC<{
  bookingId: string;
  onSuccess: (success?: boolean) => void;
}> = ({ bookingId, onSuccess }) => {
  const [modalType, setModalType] = useState<AVAILABLE_JOB_MODAL | null>(null);
  const { mutate, isPending } = useBookingAction(bookingId, [
    'getTechnicianJobs',
  ]);
  const { invalidateBookingOffers } = useInvalidateQueries();
  const { auth } = useAuth();

  const connectedAccount = auth?.user?.ConnectedAccount;
  const isConnectedAccountComplete = connectedAccount?.onBoardingComplete;

  const handleOfferClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      if (!isConnectedAccountComplete) {
        return;
      }
      setModalType(AVAILABLE_JOB_MODAL.OFFER);
    },
    [isConnectedAccountComplete],
  );

  const handleDeclineClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      setModalType(AVAILABLE_JOB_MODAL.DECLINE);
    },
    [],
  );

  const handleDeclineConfirm = () => {
    mutate(
      {
        jobId: bookingId,
        action: JOB_ACTION.REJECT,
      },
      {
        onSuccess: (response) => {
          if (response) {
            onSuccess(true);
            setModalType(AVAILABLE_JOB_MODAL.DECLINED);
            invalidateBookingOffers();
          }
        },
      },
    );
  };

  const handleCloseModal = () => {
    setModalType(null);
  };

  return (
    <div className='flex gap-2 justify-end'>
      <TooltipComponent
        text={decline}
        trigger={
          <ButtonWithIcon
            icon={<BsXCircle className='!w-5 !h-5' />}
            onClick={handleDeclineClick}
            styleType={AVAILABLE_JOB_MODAL.DECLINE}
          />
        }
      />

      <TooltipComponent
        text={
          !isConnectedAccountComplete
            ? 'Please connect your account first'
            : offer
        }
        trigger={
          <ButtonWithIcon
            icon={<BsCheckCircle className='!w-5 !h-5' />}
            onClick={handleOfferClick}
            styleType={AVAILABLE_JOB_MODAL.OFFER}
            disabled={!isConnectedAccountComplete}
          />
        }
      />

      {modalType && (
        <JobModal
          modalType={modalType}
          onClose={handleCloseModal}
          onDeclineConfirm={handleDeclineConfirm}
          isDeclinedPending={isPending}
          bookingId={bookingId}
          onSuccess={onSuccess}
        />
      )}
    </div>
  );
};

export default ActionsCell;
