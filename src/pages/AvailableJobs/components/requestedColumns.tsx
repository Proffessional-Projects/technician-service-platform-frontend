/* eslint-disable max-lines */
import { useCallback, useState } from 'react';
import { BsXCircle } from 'react-icons/bs';

import { AVAILABLE_JOB_MODAL } from '@/@types/availableJobs';
import { IBookingResponse } from '@/@types/booking';
import TableHeading from '@/components/Table/TableHeading';
import TooltipComponent from '@/components/Tooltip';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { JOB_ACTION, urgencyPriority } from '@/constants';
import { useInvalidateQueries } from '@/hooks/useInvalidateQueries';
import { useBookingAction } from '@/hooks/useMutationData';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { formatToTitleCase, getUrgencyClass } from '@/utils/common';
import { ColumnDef, Row } from '@tanstack/react-table';

import JobModal from './JobModal';

const { tableData, cancelRequest } = strings.availableJobs;

const columnDefinitions = [
  { id: 'customerName', name: tableData?.customerName },
  { id: 'machineryType', name: tableData.machine },
  { id: 'serviceCategory', name: tableData.serviceCategory },
  { id: 'notes', name: tableData.notes },
  { id: 'urgency', name: tableData.urgency },
  { id: 'viewDetails', name: tableData.action },
];

export const RequestedJobsColumns = (): ColumnDef<IBookingResponse>[] => {
  const [modalType, setModalType] = useState<AVAILABLE_JOB_MODAL | null>(null);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(
    null,
  );
  const { invalidateTechnicianJobs } = useInvalidateQueries();
  const { mutate, isPending } = useBookingAction(selectedBookingId || '', [
    'getBookingOffers',
  ]);

  const handleDeclineClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>, bookingId: string) => {
      e.stopPropagation();
      setSelectedBookingId(bookingId);
      setModalType(AVAILABLE_JOB_MODAL.DECLINE);
    },
    [],
  );

  const handleDeclineConfirm = () => {
    mutate(
      {
        jobId: selectedBookingId || '',
        action: JOB_ACTION.REJECT,
      },
      {
        onSuccess: (response) => {
          if (response) {
            setModalType(null);
            setSelectedBookingId(null);
            invalidateTechnicianJobs();
          }
        },
      },
    );
  };

  const handleCloseModal = () => {
    setModalType(null);
    setSelectedBookingId(null);
  };

  return columnDefinitions.map((column) => ({
    id: column.id,
    accessorKey: column.id,
    header: () => (
      <TableHeading
        classNames={cn(
          'flex font-semibold text-black text-sm',
          column.id === 'machineryType' ? 'text-black' : '',
        )}
        text={column.name || '-'}
      />
    ),
    cell: ({ row }: { row: Row<IBookingResponse> }) => {
      const bookingId = row.original.id;
      switch (column.id) {
        case 'machineryType':
          return (
            <Typography variant='md' className='flex flex-1 gap-3 items-center'>
              <span className='truncate'>
                {row.original?.bookingDetails?.machineryType || '-'}
              </span>
            </Typography>
          );
        case 'urgency':
          return (
            <div className='flex justify-center items-center w-full'>
              <Typography
                variant='md'
                className={cn(
                  'flex font-semibold py-1 justify-center items-center text-center capitalize border bg-opacity-10 rounded-lg w-32',
                  getUrgencyClass(row.original?.bookingDetails?.urgency),
                )}
              >
                {formatToTitleCase(row.original?.bookingDetails?.urgency) ||
                  '-'}
              </Typography>
            </div>
          );
        case 'viewDetails':
          return (
            <div
              className='flex justify-center items-center'
              onClick={(e) => e.stopPropagation()}
            >
              <TooltipComponent
                text={cancelRequest}
                trigger={
                  <Button
                    onClick={(e) => handleDeclineClick(e, bookingId)}
                    className='rounded-full w-10 h-10 flex gap-1 justify-center items-center border-none cursor-pointer bg-tomatoRed/20 text-tomatoRed hover:bg-tomatoRed/30'
                  >
                    <BsXCircle className='!w-5 !h-5' />
                  </Button>
                }
              />

              {modalType && selectedBookingId === bookingId && (
                <JobModal
                  modalType={modalType}
                  onClose={handleCloseModal}
                  onDeclineConfirm={handleDeclineConfirm}
                  bookingId={selectedBookingId}
                  isDeclinedPending={isPending}
                />
              )}
            </div>
          );
        case 'notes':
          return (
            <div className='w-40'>
              <TooltipComponent
                text={row.original?.bookingDetails?.repairIssue || '-'}
                align='start'
                className='max-w-52 max-h-24 overflow-y-auto scrollbarHidden'
                trigger={
                  <div className='flex justify-start w-full'>
                    <Typography
                      variant='md'
                      className='w-40 xl:w-48 truncate text-start'
                    >
                      {row.original?.bookingDetails?.repairIssue || '-'}
                    </Typography>
                  </div>
                }
              />
            </div>
          );
        case 'serviceCategory':
          return (
            <Typography
              variant='md'
              className={cn('flex flex-1 justify-center')}
            >
              {formatToTitleCase(
                row.original?.bookingDetails?.serviceCategory,
              ) || '-'}
            </Typography>
          );
        case 'customerName':
          return (
            <Typography variant='md' className={cn('flex flex-1')}>
              {formatToTitleCase(
                row.original?.customer?.user?.profile?.fullName || '-',
              ) || ''}
            </Typography>
          );
        default:
          return null;
      }
    },
    enableSorting: ['urgency', 'serviceCategory'].includes(column.id),
    sortingFn: (() => {
      switch (column.id) {
        case 'urgency':
          return (rowA, rowB) => {
            const urgencyA =
              rowA.original.bookingDetails.urgency?.toUpperCase();
            const urgencyB =
              rowB.original.bookingDetails.urgency?.toUpperCase();
            return (
              urgencyPriority[urgencyA as keyof typeof urgencyPriority] -
              urgencyPriority[urgencyB as keyof typeof urgencyPriority]
            );
          };
        case 'serviceCategory':
          return (rowA: Row<IBookingResponse>, rowB: Row<IBookingResponse>) => {
            const categoryA =
              rowA.original.bookingDetails.serviceCategory?.toUpperCase();
            const categoryB =
              rowB.original.bookingDetails.serviceCategory?.toUpperCase();
            return categoryA.localeCompare(categoryB);
          };
        default:
          return undefined;
      }
    })(),
  }));
};
