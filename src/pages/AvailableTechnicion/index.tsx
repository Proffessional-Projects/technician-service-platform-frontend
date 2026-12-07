import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { BookingStatus, IBookingOffer } from '@/@types/booking';
import { DataTable } from '@/components/DataTable';
import TablePagination from '@/components/Table/TablePagination';
import { Typography } from '@/components/Typography';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';
import { getBookingAllOffersById } from '@/services/booking';

import { JobAllOffers } from './components/columns';

const AvailableTechnician = () => {
  const staticText = strings.availableTechnicians;
  const [pageIndex, setPageIndex] = useState(0);
  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();
  const { data, isLoading } = useGenericQuery(
    ['getBookingAllOffersById', id],
    () => getBookingAllOffersById(id as string),
    {
      refetchInterval: 15000,
      refetchIntervalInBackground: true,
    },
  );

  const columns = JobAllOffers();

  useEffect(() => {
    if (!data || !id) return;
    if (data?.booking?.status !== BookingStatus.BOOKING_CREATED) {
      navigate(ROUTES.TRACK_ORDER.replace(':id', id));
    }
  }, [data]);

  return (
    <div className='flex flex-col gap-2 h-full'>
      <div className='flex justify-between'>
        <Typography variant='subheading'>{staticText.title}</Typography>
      </div>

      <div>
        <DataTable
          headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
          cellClassName='border-b border-borderColor'
          columns={columns}
          data={(data?.booking?.offers as unknown as IBookingOffer[]) || []}
          pageCount={0}
          loading={isLoading}
        />
      </div>

      {Array.isArray(data) && data.length > 1 ? (
        <TablePagination
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
          totalPages={pageIndex}
        />
      ) : null}
    </div>
  );
};
export default AvailableTechnician;
