import React, { useState } from 'react';

import { IBookingResponse } from '@/@types/booking';
import { DataTable } from '@/components/DataTable';
import TablePagination from '@/components/Table/TablePagination';
import { Typography } from '@/components/Typography';
import { ScrollArea } from '@/components/ui/scrollArea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BOOKING_TABS, ROWS_PER_PAGE } from '@/constants';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { getAllBookings } from '@/services/booking';
import { getStatusQuery } from '@/utils/common';

import { AcceptedJobsColumn } from './components/columns';

const AcceptedJobs = () => {
  const staticText = strings.acceptedJobs;
  const [activeTab, setActiveTab] = useState(BOOKING_TABS.ALL);
  const [pageIndex, setPageIndex] = useState(0);

  const { data, isLoading } = useGenericQuery(
    ['getAllAcceptedBookings', pageIndex + 1, activeTab],
    () =>
      getAllBookings(pageIndex + 1, ROWS_PER_PAGE, getStatusQuery(activeTab), {
        sortBy: 'createdAt',
        sortOrder: 'desc',
      }),
    {
      enabled: true,
      refetchInterval: 15000,
      refetchIntervalInBackground: true,
    },
  );

  const columns = AcceptedJobsColumn();

  const handleTabChange = (value: string) => {
    setActiveTab(value as BOOKING_TABS);
    setPageIndex(0);
  };

  return (
    <div className='flex flex-col gap-2 h-full'>
      <div className='flex justify-between'>
        <Typography variant='subheading'>{staticText.title}</Typography>
      </div>

      <div>
        <Tabs
          defaultValue={BOOKING_TABS.ALL}
          value={activeTab}
          onValueChange={handleTabChange}
        >
          <TabsList className='flex relative overflow-x-scroll scrollbarHidden'>
            <TabsTrigger value={BOOKING_TABS.ALL}>{staticText.all}</TabsTrigger>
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
      <ScrollArea type='always' className='h-full'>
        <Tabs
          defaultValue={BOOKING_TABS.ALL}
          value={activeTab}
          onValueChange={handleTabChange}
          className='flex-grow size-full border-b'
        >
          <TabsContent key={activeTab} value={activeTab}>
            <DataTable
              headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
              cellClassName='border-b border-borderColor'
              columns={
                activeTab !== BOOKING_TABS.CANCELLED
                  ? columns
                  : columns.filter(
                      (column) =>
                        column.id !== 'status' && column.id !== 'viewDetails',
                    )
              }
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

export default AcceptedJobs;
