import {
  FaCcAmex,
  FaCcMastercard,
  FaCcVisa,
  FaCreditCard,
} from 'react-icons/fa';

const CreditCardBrand = ({ brand }: { brand: string }) => {
  switch (brand) {
    case 'visa':
      return <FaCcVisa />;
    case 'mastercard':
      return <FaCcMastercard />;
    case 'amex':
      return <FaCcAmex />;
    default:
      return <FaCreditCard />;
  }
};

export default CreditCardBrand;
