import React from 'react';
// import { FaStreetView } from 'react-icons/fa6';
import { GrContactInfo } from 'react-icons/gr';
import { HiOutlineEye } from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';

import { BookingStatus, IBookingResponse } from '@/@types/booking';
import DocumentsIcon from '@/assets/svgs/DocumentIcon';
import TooltipComponent from '@/components/Tooltip';
import { Button } from '@/components/ui/button';
import { BUTTON_VARIANT } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';

const { viewDetails, invoice } = strings.booking.tableData.statusBtn;

interface ButtonWithIconProps {
  icon: React.ReactNode;
  onClick: () => void;
  variant?: BUTTON_VARIANT;
  disabled?: boolean;
  styleClass?: string;
}

const ButtonWithIcon: React.FC<ButtonWithIconProps> = ({
  icon,
  onClick,
  variant = BUTTON_VARIANT.DEFAULT,
  disabled = false,
  styleClass = '',
}) => {
  const baseStyles =
    'rounded-full w-10 h-10 flex gap-1 justify-center items-center text-white border-none';
  const disabledStyles =
    ' bg-SteelGray/20 text-SteelGray custom-disabled cursor-not-allowed';
  const enabledStyles = 'cursor-pointer text-primary bg-primary/20';

  return (
    <Button
      variant={variant}
      className={cn(
        baseStyles,
        disabled ? disabledStyles : enabledStyles,
        styleClass,
      )}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
    >
      {icon}
    </Button>
  );
};

const ActionsCell: React.FC<{ row: IBookingResponse }> = ({ row }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(ROUTES.TRACK_ORDER.replace(':id', row.id));
  };

  const handleViewInvoice = () =>
    window.open(row?.bookingInvoice?.invoiceUrl, '_blank');

  const handlePendingRequest = () => {
    if (row.status === BookingStatus.BOOKING_CREATED) {
      navigate(ROUTES.AVAILABLE_TECHNICIANS.replace(':id', row.id));
    }
  };

  const renderStatusButton = () => {
    const button = (
      <ButtonWithIcon
        icon={<HiOutlineEye className='!w-5 !h-5' />}
        onClick={handleViewDetails}
      />
    );

    return <TooltipComponent text={viewDetails} trigger={button} />;
  };

  const isInvoiceDisabled =
    row.status !== BookingStatus.PENDING_PAYMENT &&
    row.status !== BookingStatus.COMPLETED;

  return (
    <div className='flex flex-row space-x-2 justify-center'>
      {row.status !== BookingStatus.BOOKING_CANCELED && (
        <TooltipComponent
          text={invoice}
          trigger={
            <ButtonWithIcon
              icon={
                <DocumentsIcon
                  className={`!w-5 !h-5 ${isInvoiceDisabled ? '!text-SteelGray' : ''}`}
                />
              }
              onClick={handleViewInvoice}
              variant={BUTTON_VARIANT.OUTLINE}
              disabled={isInvoiceDisabled}
            />
          }
        />
      )}

      {renderStatusButton()}
      {row.status === BookingStatus.BOOKING_CREATED && (
        <TooltipComponent
          text='Pending Request'
          trigger={
            <ButtonWithIcon
              icon={<GrContactInfo className='!w-5 !h-5' />}
              onClick={handlePendingRequest}
              variant={BUTTON_VARIANT.OUTLINE}
            />
          }
        />
      )}
    </div>
  );
};
export default ActionsCell;
