import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiPlus } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

import { IBookingResponse } from '@/@types/booking';
import { DataTable } from '@/components/DataTable';
import TablePagination from '@/components/Table/TablePagination';
import { Typography } from '@/components/Typography';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scrollArea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BOOKING_TABS, ROWS_PER_PAGE } from '@/constants';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { ROUTES } from '@/routes';
import { getAllBookings } from '@/services/booking';
import { getStatusQuery } from '@/utils/common';

import { BookingColumns } from './components/columns';

const Bookings = () => {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const staticText = strings.booking;
  const [activeTab, setActiveTab] = useState(BOOKING_TABS.ALL);
  const [pageIndex, setPageIndex] = useState(0);

  const columns = BookingColumns();

  const handleTabChange = (value: string) => {
    setActiveTab(value as BOOKING_TABS);
    setPageIndex(0);
  };

  const { data, isLoading } = useGenericQuery(
    ['getAllBookings', pageIndex + 1, activeTab],
    () =>
      getAllBookings(pageIndex + 1, ROWS_PER_PAGE, getStatusQuery(activeTab), {
        sortBy: 'createdAt',
        sortOrder: 'desc',
      }),
    { enabled: true, refetchOnMount: true, refetchInterval: 15000 },
  );

  const handleCreateBooking = () => {
    if (auth?.user?.taxInformation) {
      navigate(ROUTES.CREATE_BOOKING);
    } else {
      toast.error(strings.errors.taxInformation);
    }
  };

  return (
    <div className='flex flex-col gap-2 h-full'>
      <div className='flex justify-between'>
        <Typography variant='subheading'>{staticText.title}</Typography>
        <Button className='w-40' onClick={handleCreateBooking}>
          <div className='flex justify-between items-center gap-1'>
            <FiPlus className='w-8 h-8 text-white' />
            {staticText.createBooking}
          </div>
        </Button>
      </div>

      {!auth?.user?.taxInformation && (
        <Alert variant='warning' className='mb-4'>
          <AlertDescription>
            {strings.warning.taxInformation.start}{' '}
            <Link
              to='/settings/manage-payment-method'
              className='font-medium underline'
            >
              {strings.warning.taxInformation.link}
            </Link>{' '}
            {strings.warning.taxInformation.end}
          </AlertDescription>
        </Alert>
      )}

      <div>
        <Tabs
          defaultValue={BOOKING_TABS.ALL}
          value={activeTab}
          onValueChange={handleTabChange}
        >
          <TabsList className='flex overflow-x-scroll scrollbarHidden'>
            <TabsTrigger value={BOOKING_TABS.ALL}>{staticText.all}</TabsTrigger>
            <TabsTrigger value={BOOKING_TABS.CONFIRMED}>
              {staticText.confirmed}
            </TabsTrigger>
            <TabsTrigger value={BOOKING_TABS.PENDING}>
              {staticText.pending}
            </TabsTrigger>
            <TabsTrigger value={BOOKING_TABS.IN_PROGRESS}>
              {staticText.inProgress}
            </TabsTrigger>
            <TabsTrigger value={BOOKING_TABS.PAYMENT}>
              {staticText.payment}
            </TabsTrigger>
            <TabsTrigger value={BOOKING_TABS.COMPLETED}>
              {staticText.completed}
            </TabsTrigger>
            <TabsTrigger value={BOOKING_TABS.CANCELLED}>
              {staticText.cancelled}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <ScrollArea className='h-full'>
        <Tabs
          defaultValue={BOOKING_TABS.ALL}
          value={activeTab}
          onValueChange={handleTabChange}
          className='flex-grow size-full'
        >
          <TabsContent key={activeTab} value={activeTab}>
            <DataTable
              headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
              cellClassName='border-b border-borderColor'
              columns={columns}
              data={(data?.bookings as unknown as IBookingResponse[]) || []}
              pageCount={data?.totalPages || 0}
              loading={isLoading}
            />
          </TabsContent>
        </Tabs>
      </ScrollArea>
      {data?.totalPages && data.totalPages > 1 ? (
        <TablePagination
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
          totalPages={data.totalPages}
        />
      ) : null}
    </div>
  );
};
export default Bookings;
