import React from 'react';

const SecurityBanner = () => {
  return (
    <div className='absolute mx-auto left-1/2 w-full max-w-max -translate-x-1/2 bottom-0 bg-[#f9fafb] border border-[#eaecf0] rounded-lg p-4 flex items-start'>
      <div className='w-10 h-10 rounded-full bg-[#f0f0ff] flex items-center justify-center mr-4 flex-shrink-0'>
        <svg
          width='20'
          height='20'
          viewBox='0 0 20 20'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M16.6667 9.16667H3.33333C2.41286 9.16667 1.66667 9.91286 1.66667 10.8333V16.6667C1.66667 17.5871 2.41286 18.3333 3.33333 18.3333H16.6667C17.5871 18.3333 18.3333 17.5871 18.3333 16.6667V10.8333C18.3333 9.91286 17.5871 9.16667 16.6667 9.16667Z'
            stroke='#5932EA'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M5 14.1667C5.46024 14.1667 5.83333 13.7936 5.83333 13.3333C5.83333 12.8731 5.46024 12.5 5 12.5C4.53976 12.5 4.16667 12.8731 4.16667 13.3333C4.16667 13.7936 4.53976 14.1667 5 14.1667Z'
            fill='#5932EA'
          />
          <path
            d='M8.33333 14.1667C8.79357 14.1667 9.16667 13.7936 9.16667 13.3333C9.16667 12.8731 8.79357 12.5 8.33333 12.5C7.8731 12.5 7.5 12.8731 7.5 13.3333C7.5 13.7936 7.8731 14.1667 8.33333 14.1667Z'
            fill='#5932EA'
          />
          <path
            d='M5.83333 5.83333V4.16667C5.83333 3.50363 6.09672 2.86774 6.56557 2.3989C7.03441 1.93006 7.6703 1.66667 8.33333 1.66667H11.6667C12.3297 1.66667 12.9656 1.93006 13.4344 2.3989C13.9033 2.86774 14.1667 3.50363 14.1667 4.16667V5.83333'
            stroke='#5932EA'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </div>
      <div>
        <h4 className='font-medium mb-1 text-sm'>Secure Payment Processing</h4>
        <p className='text-xs text-[#667085]'>
          Your payment and tax information is securely processed and stored. We
          use Stripe for payment processing and follow PCI DSS guidelines for
          handling sensitive data.
        </p>
      </div>
    </div>
  );
};

export default SecurityBanner;
