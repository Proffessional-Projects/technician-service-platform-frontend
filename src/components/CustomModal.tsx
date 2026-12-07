import React from 'react';

interface CustomModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  children: React.ReactNode;
  customStyle?: string;
  innerStyle?: string;
}

const CustomModal: React.FC<CustomModalProps> = ({
  isOpen,
  setIsOpen,
  children,
  customStyle = '',
  innerStyle = '',
}) => {
  if (!isOpen) return null;

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div
      className={`fixed z-20 flex items-center justify-center m-4 ${customStyle}`}
      style={{ backgroundColor: 'transparent' }}
      onClick={closeModal}
    >
      <div
        className={`bg-white shadow-lg rounded-lg p-4 md:p-6 ${innerStyle}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

export default CustomModal;
