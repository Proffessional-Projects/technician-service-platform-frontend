import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { AVAILABLE_JOBS } from '@/@types/availableJobs';
import { IBookingResponse } from '@/@types/booking';
import { DataTable } from '@/components/DataTable';
import TablePagination from '@/components/Table/TablePagination';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scrollArea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ROWS_PER_PAGE } from '@/constants';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { ROUTES } from '@/routes';
import { getBookingOffers, getTechnicianJobs } from '@/services/booking';

import { AvailableJobsColumns } from './components/columns';
import { RequestedJobsColumns } from './components/requestedColumns';

const AvailableJobs = () => {
  const staticText = strings.availableJobs;
  const [activeTab, setActiveTab] = useState(AVAILABLE_JOBS.ALL);
  const [pageIndex, setPageIndex] = useState(0);
  const navigate = useNavigate();
  const { auth } = useAuth();

  const connectedAccount = auth?.user?.ConnectedAccount;
  const isConnectedAccountComplete = connectedAccount?.onBoardingComplete;

  const handleTabChange = (value: string) => {
    setActiveTab(value as AVAILABLE_JOBS);
    setPageIndex(0);
  };

  const handleConnectAccount = () => {
    navigate(ROUTES.MANAGE_PAYMENT_METHOD);
  };

  const { data: allJobsData, isLoading: allJobsLoading } = useGenericQuery(
    ['getTechnicianJobs', pageIndex + 1],
    () =>
      getTechnicianJobs(pageIndex + 1, ROWS_PER_PAGE, {
        sortBy: 'createdAt',
        sortOrder: 'desc',
      }),
    {
      enabled: activeTab === AVAILABLE_JOBS.ALL && isConnectedAccountComplete,
      refetchInterval: 15000, // 15 seconds
      refetchIntervalInBackground: true,
    },
  );

  const { data: requestedJobsData, isLoading: requestedJobsLoading } =
    useGenericQuery(
      ['getBookingOffers', pageIndex + 1],
      () =>
        getBookingOffers(pageIndex + 1, ROWS_PER_PAGE, {
          sortBy: 'createdAt',
          sortOrder: 'desc',
        }),
      {
        enabled:
          activeTab === AVAILABLE_JOBS.REQUESTED && isConnectedAccountComplete,
        refetchInterval: 15000,
        refetchIntervalInBackground: true,
      },
    );

  const handleRowClick = (data: IBookingResponse) => {
    navigate(ROUTES.AVAILABLE_JOBS_DETAILS.replace(':id', data.id));
  };

  const availableJobs = allJobsData?.availableJobs || [];
  const requestedJobs = requestedJobsData?.bookings || [];

  return (
    <div className='flex flex-col gap-2 h-full'>
      <div className='flex justify-between'>
        <Typography variant='subheading'>{staticText.title}</Typography>
      </div>

      {!isConnectedAccountComplete && (
        <div className='bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4'>
          <div className='flex flex-col gap-2'>
            <Typography variant='md' className='font-semibold text-yellow-800'>
              {staticText.connectAccount.title}
            </Typography>
            <Typography variant='sm' className='text-yellow-700'>
              {staticText.connectAccount.description}
            </Typography>
            <Button
              onClick={handleConnectAccount}
              variant='default'
              className='w-fit'
            >
              {staticText.connectAccount.buttonText}
            </Button>
          </div>
        </div>
      )}

      <div>
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className='flex overflow-x-scroll scrollbarHidden'>
            <TabsTrigger value={AVAILABLE_JOBS.ALL}>
              {staticText.allJobs}
            </TabsTrigger>
            <TabsTrigger value={AVAILABLE_JOBS.REQUESTED}>
              {staticText.requested}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea type='always' className='h-full'>
        <Tabs
          value={activeTab}
          onValueChange={handleTabChange}
          className='flex-grow w-full h-full border-b'
        >
          <TabsContent key={AVAILABLE_JOBS.ALL} value={AVAILABLE_JOBS.ALL}>
            <DataTable
              headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
              cellClassName='border-b border-borderColor'
              columns={AvailableJobsColumns()}
              data={availableJobs}
              pageCount={allJobsData?.totalPages || 0}
              loading={allJobsLoading}
              handleRowClick={handleRowClick}
            />
          </TabsContent>

          <TabsContent
            key={AVAILABLE_JOBS.REQUESTED}
            value={AVAILABLE_JOBS.REQUESTED}
          >
            <DataTable
              headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
              cellClassName='border-b border-borderColor'
              columns={RequestedJobsColumns()}
              data={(requestedJobs as unknown as IBookingResponse[]) || []}
              pageCount={requestedJobsData?.totalPages || 0}
              loading={requestedJobsLoading}
            />
          </TabsContent>
        </Tabs>
      </ScrollArea>

      {/* Pagination Handling */}
      {((activeTab === AVAILABLE_JOBS.ALL &&
        (allJobsData?.totalPages || 0) > 1) ||
        (activeTab === AVAILABLE_JOBS.REQUESTED &&
          (requestedJobsData?.totalPages || 0) > 1)) && (
        <TablePagination
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
          totalPages={
            activeTab === AVAILABLE_JOBS.ALL
              ? allJobsData?.totalPages || 0
              : requestedJobsData?.totalPages || 0
          }
        />
      )}
    </div>
  );
};

export default AvailableJobs;
