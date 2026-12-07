import { IBookingOffer } from '@/@types/booking';
import TableHeading from '@/components/Table/TableHeading';
import TooltipComponent from '@/components/Tooltip';
import { Typography } from '@/components/Typography';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { formatToTitleCase } from '@/utils/common';
import { getLocalDate } from '@/utils/dateTime';
import { formatPrice } from '@/utils/helpers';
import { ColumnDef, Row } from '@tanstack/react-table';

import ActionsCell from './ActionsCell';

const { tableData } = strings.availableTechnicians;

const columnDefinitions = [
  { id: 'technicianName', name: tableData.technicianName },
  { id: 'note', name: tableData.note },
  { id: 'arrivalDate', name: tableData.arrivalDate },
  { id: 'arrivalTime', name: tableData.arrivalTime },
  { id: 'pricing', name: tableData.pricing },
  { id: 'ratings', name: tableData.ratings },
  { id: 'viewDetails', name: tableData.action },
];

const textDisplayColumns = columnDefinitions.map((column) => ({
  id: column.id,
  accessorKey: column.id,
  header: () => (
    <TableHeading
      classNames={cn('flex font-semibold text-black text-sm')}
      text={column.name || '-'}
    />
  ),
  cell: ({ row }: { row: Row<IBookingOffer> }) => {
    switch (column.id) {
      case 'viewDetails':
        return (
          <div
            className='flex justify-center items-center'
            onClick={(e) => e.stopPropagation()}
          >
            <ActionsCell
              bookingId={row.original?.bookingId}
              offerId={row.original?.id}
            />
          </div>
        );
      case 'note': {
        const { note } = row.original;
        return (
          <div
            className={cn(
              'flex flex-1',
              note === '' ? 'justify-center' : 'justify-start',
            )}
          >
            {note === '' ? (
              <Typography variant='md'>-</Typography>
            ) : (
              <TooltipComponent
                text={note}
                align='start'
                className='max-w-64 max-h-24 overflow-scroll scrollbarHidden'
                trigger={
                  <Typography variant='md' className='w-40 text-start truncate'>
                    {note}
                  </Typography>
                }
              />
            )}
          </div>
        );
      }
      case 'technicianName':
        return (
          <Typography variant='md' className={cn('flex flex-1')}>
            {formatToTitleCase(
              row.original?.technician.user.profile.fullName,
            ) || ''}
          </Typography>
        );
      case 'arrivalDate':
        return (
          <Typography
            variant='md'
            className={cn('flex flex-1 justify-center truncate')}
          >
            {getLocalDate(row.original.arrivalDateTime, 'MMMM D, YYYY') || '-'}
          </Typography>
        );
      case 'arrivalTime':
        return (
          <Typography
            variant='md'
            className={cn('flex flex-1 justify-center truncate')}
          >
            {getLocalDate(row.original.arrivalDateTime, 'hh:mm a') || '-'}
          </Typography>
        );
      case 'ratings': {
        const { averageRating } = row.original.technician;
        return (
          <Typography
            variant='md'
            className={cn('flex flex-1 justify-center truncate')}
          >
            {averageRating || tableData.notRated}
          </Typography>
        );
      }
      case 'pricing': {
        const { pricingType, price, hourlyRate } = row.original;
        return (
          <Typography
            variant='md'
            className={cn('flex flex-1 justify-center truncate')}
          >
            {pricingType === 'FIXED'
              ? formatPrice((price || 0) * 100, 'FIXED')
              : formatPrice((hourlyRate || 0) * 100, 'HOURLY')}
          </Typography>
        );
      }
      default:
        return null;
    }
  },
}));

export const JobAllOffers = (): ColumnDef<IBookingOffer>[] => {
  return [...textDisplayColumns];
};
