/* eslint-disable max-lines */
import {
  BookingStatus,
  IBookingDetails,
  IBookingResponse,
} from '@/@types/booking';
import TableHeading from '@/components/Table/TableHeading';
import TooltipComponent from '@/components/Tooltip';
import { Typography } from '@/components/Typography';
import { ADMIN_PORTAL } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import ActionsCell from '@/pages/UserManagement/components/ActionCell';
import {
  formatToTitleCase,
  getBookingStatusDisplay,
  getUrgencyClass,
  STATUS_COLORS,
} from '@/utils/common';
import { getLocalDate } from '@/utils/dateTime';
import { ColumnDef, Row } from '@tanstack/react-table';

const { tableData } = strings.booking;

const columnDefinitions = [
  { id: 'jobID', name: tableData.jobID },
  { id: 'customerName', name: tableData.customerName },
  { id: 'technicianName', name: tableData.technicianName },
  { id: 'status', name: tableData.status },
  { id: 'urgency', name: tableData.urgency },
  { id: 'location', name: tableData.location },
  { id: 'createdDate', name: tableData.createdDate },
  { id: 'viewDetails', name: tableData.action },
];

const textDisplayColumns = columnDefinitions.map((column) => ({
  id: column.id,
  accessorKey: column.id,
  header: () => (
    <TableHeading
      classNames={`flex font-semibold text-black text-sm ${column.id === 'createdDate' ? 'w-40' : 'w-fit'}}`}
      text={column.name || '-'}
    />
  ),
  cell: ({ row }: { row: Row<IBookingResponse> }) => {
    let cellValue = '';
    switch (column.id) {
      case 'jobID':
        cellValue = row.original?.readableId || '';
        break;
      case 'customerName':
        cellValue = row.original?.customer?.fullName || '';
        break;
      case 'technicianName':
        cellValue = row.original?.technician?.fullName || '';
        break;
      case 'urgency':
        cellValue = row.original.bookingDetails.urgency || '';
        break;
      case 'status':
        cellValue = getBookingStatusDisplay(
          row.original.status as BookingStatus,
        );
        break;
      case 'createdDate':
        cellValue = getLocalDate(row.original.createdAt, 'MMMM D, YYYY') || '';
        break;
      case 'location':
        cellValue = row.original.bookingDetails.address || '';
        break;
      default:
        cellValue =
          row.original.bookingDetails[
            column.id as keyof IBookingDetails
          ]?.toString() || '';
    }

    const isEmpty = !cellValue.trim();
    const displayValue = isEmpty ? '-' : cellValue;

    const renderCellContent = () => {
      if (column.id === 'location') {
        return (
          <TooltipComponent
            text={displayValue}
            align='start'
            className='min-w-48 max-w-64 max-h-24 overflow-scroll scrollbarHidden w-2'
            trigger={
              <div
                className={cn('flex', {
                  'justify-center': isEmpty,
                  'justify-start': !isEmpty,
                })}
              >
                <Typography variant='md' className='w-48 text-start truncate'>
                  {displayValue}
                </Typography>
              </div>
            }
          />
        );
      } else if (column.id === 'urgency') {
        return (
          <Typography
            variant='md'
            className={cn(
              'flex flex-1 w-24 font-semibold py-1 capitalize border bg-opacity-10 rounded-lg justify-center',
              getUrgencyClass(displayValue),
            )}
          >
            {formatToTitleCase(displayValue) || '-'}
          </Typography>
        );
      } else if (column.id === 'status') {
        return (
          <Typography
            variant='md'
            className={cn(
              'flex flex-1 truncate w-32 py-1 mx-auto border bg-opacity-10 rounded-lg justify-center',
              STATUS_COLORS[
                row.original.status as keyof typeof STATUS_COLORS
              ] || 'text-gray-600 bg-gray-50',
            )}
          >
            {getBookingStatusDisplay(row.original.status as BookingStatus)}
          </Typography>
        );
      } else if (column.id === 'viewDetails') {
        return (
          <div className='flex justify-center items-center'>
            <ActionsCell
              id={row.original.id as string}
              userJob={ADMIN_PORTAL.JOB}
            />
          </div>
        );
      }

      return (
        <Typography
          variant='md'
          className={cn('flex flex-1', {
            'justify-center': isEmpty,
            'justify-start': !isEmpty,
          })}
        >
          {displayValue}
        </Typography>
      );
    };

    return renderCellContent();
  },
  enableSorting: ['urgency', 'status', 'createdDate'].includes(column.id),
  sortingFn: (() => {
    switch (column.id) {
      case 'urgency':
        return (rowA: Row<IBookingResponse>, rowB: Row<IBookingResponse>) => {
          const urgencyA = rowA.original.bookingDetails.urgency?.toUpperCase();
          const urgencyB = rowB.original.bookingDetails.urgency?.toUpperCase();
          return urgencyA.localeCompare(urgencyB);
        };
      case 'status':
        return (rowA: Row<IBookingResponse>, rowB: Row<IBookingResponse>) => {
          const statusA = rowA.original.status;
          const statusB = rowB.original.status;
          return statusA.localeCompare(statusB);
        };
      case 'createdDate':
        return (rowA: Row<IBookingResponse>, rowB: Row<IBookingResponse>) => {
          const dateA = new Date(rowA.original.createdAt).getTime();
          const dateB = new Date(rowB.original.createdAt).getTime();
          return dateA - dateB;
        };
      default:
        return undefined;
    }
  })(),
}));
export const JobManagementColumns = (): ColumnDef<IBookingResponse>[] => {
  return [...textDisplayColumns];
};
