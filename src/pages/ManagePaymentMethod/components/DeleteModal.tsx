import React from 'react';
import { AiOutlineClose } from 'react-icons/ai';

import CustomModal from '@/components/CustomModal';
import Loader from '@/components/Loader';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { strings } from '@/locales'; // Import localization

interface DeleteModalProps {
  isOpen: boolean;
  isDeletePending: boolean;
  setIsOpen: (open: boolean) => void;
  handleConfirm: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  isOpen,
  setIsOpen,
  handleConfirm,
  isDeletePending,
}) => {
  const staticText = strings.paymentMethods.deleteModal; // Access localized strings

  const handleCancel = () => {
    setIsOpen(false);
  };

  return (
    <CustomModal
      customStyle='fixed inset-0 flex items-center justify-center z-50"'
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    >
      <div className='relative w-[400px] flex flex-col items-start gap-4 '>
        {/* Close Button */}
        <button
          className='absolute top-2 right-2 text-gray-500 hover:text-black'
          onClick={() => setIsOpen(false)}
        >
          <AiOutlineClose size={20} />
        </button>

        <Typography variant='md' className='text-black font-semibold'>
          {staticText.title}
        </Typography>
        <Typography variant='sm' className='text-gray-600'>
          {staticText.description}
        </Typography>

        <div className='flex w-full gap-4 justify-end'>
          <Button
            variant='outline'
            disabled={isDeletePending}
            onClick={handleCancel}
          >
            {staticText.cancel}
          </Button>
          <Button
            variant='destructive'
            disabled={isDeletePending}
            onClick={handleConfirm}
          >
            {isDeletePending ? <Loader /> : staticText.delete}
          </Button>
        </div>
      </div>
    </CustomModal>
  );
};

export default DeleteModal;
