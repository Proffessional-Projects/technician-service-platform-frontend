import React, { useCallback, useState } from 'react';
import { BsCheckCircle } from 'react-icons/bs';

import { AVAILABLE_JOB_MODAL } from '@/@types/availableJobs';
import TooltipComponent from '@/components/Tooltip';
import { Button } from '@/components/ui/button';
import { BUTTON_VARIANT } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';

import AcceptJobModal from './AcceptJobModal';

const { offer } = strings.availableJobs.tableData;

interface ButtonWithIconProps {
  icon: React.ReactNode;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: BUTTON_VARIANT;
  styleType: AVAILABLE_JOB_MODAL;
}

const ButtonWithIcon: React.FC<ButtonWithIconProps> = ({
  icon,
  onClick,
  variant = BUTTON_VARIANT.DEFAULT,
  styleType,
}) => {
  const baseStyles =
    'rounded-full w-10 h-10 flex gap-1 justify-center items-center text-white border-none cursor-pointer';

  const styleClasses =
    styleType === AVAILABLE_JOB_MODAL.OFFER
      ? 'bg-primary/20 text-primary hover:bg-primary/30'
      : 'bg-tomatoRed/20 text-tomatoRed hover:bg-tomatoRed/30';

  return (
    <Button
      variant={variant}
      className={cn(baseStyles, styleClasses)}
      onClick={onClick}
    >
      {icon}
    </Button>
  );
};

const ActionsCell: React.FC<{ bookingId: string; offerId: string }> = ({
  bookingId,
  offerId,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOfferClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      setIsModalOpen(true);
    },
    [],
  );

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className='flex gap-2 justify-end'>
      <TooltipComponent
        text={offer}
        trigger={
          <ButtonWithIcon
            icon={<BsCheckCircle className='!w-5 !h-5' />}
            onClick={handleOfferClick}
            styleType={AVAILABLE_JOB_MODAL.OFFER}
          />
        }
      />

      {isModalOpen && (
        <AcceptJobModal
          onClose={handleCloseModal}
          bookingId={bookingId}
          offerId={offerId}
        />
      )}
    </div>
  );
};
export default ActionsCell;
