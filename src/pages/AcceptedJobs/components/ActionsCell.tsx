import React from 'react';
import { GrContactInfo } from 'react-icons/gr';
import { IoLocationOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';

import { IBookingResponse } from '@/@types/booking';
import TooltipComponent from '@/components/Tooltip';
import { Button } from '@/components/ui/button';
import { BUTTON_VARIANT } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';

const { viewDetails, trackOrder } = strings.acceptedJobs;

export const enum ACCEPTED_JOB_PAGE_TYPE {
  VIEW_DETAILS = 'viewDetails',
  TRACK_ORDER = 'trackOrder',
}

interface ButtonWithIconProps {
  icon: React.ReactNode;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: BUTTON_VARIANT;
  styleType?: ACCEPTED_JOB_PAGE_TYPE;
}

const ButtonWithIcon: React.FC<ButtonWithIconProps> = ({
  icon,
  onClick,
  variant = BUTTON_VARIANT.DEFAULT,
  styleType,
}) => {
  const baseStyles =
    'rounded-full w-10 h-10 flex gap-1 justify-center items-center text-white cursor-pointer';

  const styleClasses =
    styleType === 'trackOrder'
      ? 'border-none bg-primary/20 text-primary hover:bg-primary/30'
      : 'text-primary border border-primary bg-white hover:bg-SteelGray/10';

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

const ActionsCell: React.FC<{ row: IBookingResponse }> = ({ row }) => {
  const navigate = useNavigate();

  const handleViewDetails = () =>
    navigate(
      `${ROUTES.ACCEPTED_JOBS}/${row.id}?pageType=${ACCEPTED_JOB_PAGE_TYPE.VIEW_DETAILS}`,
    );

  const handleTrackOrder = () =>
    navigate(
      `${ROUTES.ACCEPTED_JOBS}/${row.id}?pageType=${ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER}`,
    );

  return (
    <div className='flex gap-2 justify-end'>
      <TooltipComponent
        text={viewDetails}
        trigger={
          <ButtonWithIcon
            icon={<GrContactInfo className='!w-5 !h-5' />}
            onClick={handleViewDetails}
            styleType={ACCEPTED_JOB_PAGE_TYPE.VIEW_DETAILS}
          />
        }
      />

      <TooltipComponent
        text={trackOrder}
        trigger={
          <ButtonWithIcon
            icon={<IoLocationOutline className='!w-5 !h-5' />}
            onClick={handleTrackOrder}
            styleType={ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER}
          />
        }
      />
    </div>
  );
};

export default ActionsCell;
