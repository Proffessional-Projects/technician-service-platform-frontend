import React from 'react';
import { FiX } from 'react-icons/fi';

import { IBookingResponse } from '@/@types/booking';
import CustomModal from '@/components/CustomModal';

import InvoiceForm from './InvoiceForm';

interface BillingModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onClose: (success?: boolean) => void;
  bookingData: IBookingResponse;
}

const BillingModal: React.FC<BillingModalProps> = ({
  isOpen,
  setIsOpen,
  onClose,
  bookingData,
}) => {
  const invoiceData = {
    customerName: bookingData?.customer?.fullName || '',
    customerAddress: bookingData?.bookingDetails?.address || '',
    bookingId: bookingData?.id || '',
    pricingType: bookingData?.offers?.[0]?.pricingType || 'FIXED',
    hourlyRate: bookingData?.offers?.[0]?.hourlyRate || 0,
  };
  return (
    <CustomModal
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      customStyle='flex items-center justify-center'
      innerStyle='w-[calc(100vw-40px)] md:w-[calc(100vw-225px)] h-[calc(100vh-100px)] bg-white shadow-lg rounded-lg overflow-hidden'
    >
      <FiX
        size={30}
        className='cursor-pointer'
        onClick={() => {
          onClose();
        }}
      />
      <InvoiceForm data={invoiceData} onClose={onClose} />
    </CustomModal>
  );
};

export default BillingModal;
