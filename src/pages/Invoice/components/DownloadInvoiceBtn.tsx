import React from 'react';
import { BsDownload } from 'react-icons/bs';

import Loader from '@/components/Loader';
import { useGenericQuery } from '@/hooks/useQueryData';
import { downloadInvoiceFn } from '@/services/invoices';

const DownloadInvoiceBtn = ({ invoiceId }: { invoiceId: string }) => {
  const { isFetching, refetch } = useGenericQuery(
    ['downloadInvoice'],
    () => downloadInvoiceFn(invoiceId),
    {
      enabled: false,
      staleTime: 0,
    },
  );

  return (
    <div className='flex items-center justify-center'>
      {isFetching ? (
        <Loader color='#dedede' />
      ) : (
        <BsDownload
          onClick={() => refetch()}
          size={20}
          className='text-primary cursor-pointer hover:text-blue-500'
        />
      )}
    </div>
  );
};

export default DownloadInvoiceBtn;
