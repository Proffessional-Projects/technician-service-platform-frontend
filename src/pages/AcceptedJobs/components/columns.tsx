/* eslint-disable max-lines */
import { BookingStatus, IBookingResponse } from '@/@types/booking';
import TableHeading from '@/components/Table/TableHeading';
import TooltipComponent from '@/components/Tooltip';
import { Typography } from '@/components/Typography';
import { urgencyPriority } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import {
  formatToTitleCase,
  getBookingStatusDisplay,
  getUrgencyClass,
  STATUS_COLORS,
} from '@/utils/common';
import { ColumnDef, Row } from '@tanstack/react-table';

import ActionsCell from './ActionsCell';

const { tableData } = strings.availableJobs;
const columnDefinitions = [
  { id: 'customerName', name: tableData.customerName },
  { id: 'machineryType', name: tableData.machine },
  { id: 'serviceCategory', name: tableData.serviceCategory },
  { id: 'notes', name: tableData.notes },
  { id: 'urgency', name: tableData.urgency },
  { id: 'status', name: tableData.status },
  { id: 'viewDetails', name: tableData.action },
];

const textDisplayColumns = columnDefinitions.map((column) => ({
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
    const renderCellContent = () => {
      switch (column.id) {
        case 'machineryType':
          return (
            <Typography variant='md' className='flex flex-1 gap-3 items-center'>
              <span className='truncate'>
                {row.original.bookingDetails.machineryType || '-'}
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
                  getUrgencyClass(row.original.bookingDetails.urgency),
                )}
              >
                {formatToTitleCase(row.original.bookingDetails.urgency) || '-'}
              </Typography>
            </div>
          );
        case 'viewDetails':
          return (
            <div className='flex justify-center items-center'>
              <ActionsCell row={row.original} />
            </div>
          );
        case 'notes':
          return (
            <div className='w-40'>
              <TooltipComponent
                text={row.original.bookingDetails.repairIssue || '-'}
                align='start'
                className='max-w-52 max-h-24 overflow-y-auto scrollbarHidden'
                trigger={
                  <div className='flex justify-start w-full'>
                    <Typography
                      variant='md'
                      className='w-40 truncate text-start'
                    >
                      {row.original.bookingDetails.repairIssue || '-'}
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
              {formatToTitleCase(row.original.bookingDetails.serviceCategory) ||
                '-'}
            </Typography>
          );
        case 'customerName':
          return (
            <Typography variant='md' className={cn('flex flex-1')}>
              {formatToTitleCase(row.original.customer?.fullName || '-') || '-'}
            </Typography>
          );
        case 'status':
          return (
            <Typography
              variant='md'
              className={cn(
                'flex flex-1 justify-center truncate w-32 py-1 mx-auto border bg-opacity-10 rounded-lg',
                STATUS_COLORS[row.original.status as BookingStatus] ||
                  'text-gray-600 bg-gray-50',
              )}
            >
              {getBookingStatusDisplay(row.original.status as BookingStatus)}
            </Typography>
          );

        default:
          return null;
      }
    };
    return renderCellContent();
  },
  enableSorting: ['urgency', 'serviceCategory'].includes(column.id),
  sortingFn: (() => {
    switch (column.id) {
      case 'urgency':
        return (rowA: Row<IBookingResponse>, rowB: Row<IBookingResponse>) => {
          const urgencyA = rowA.original.bookingDetails.urgency?.toUpperCase();
          const urgencyB = rowB.original.bookingDetails.urgency?.toUpperCase();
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
export const AcceptedJobsColumn = (): ColumnDef<IBookingResponse>[] => {
  return [...textDisplayColumns];
};
