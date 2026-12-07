/* eslint-disable max-lines */

import { IInvoiceData, INVOICE_STATUS } from '@/@types/invoice';
import TableHeading from '@/components/Table/TableHeading';
import { Typography } from '@/components/Typography';
import { invoiceStatusPriority } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { formatPrice } from '@/utils/helpers';
import { ColumnDef, Row } from '@tanstack/react-table';

import DownloadInvoiceBtn from './DownloadInvoiceBtn';

const columnDefinitions = [
  { id: 'invoiceNo', name: strings.invoice.tableData.invoiceNo },
  { id: 'technician', name: strings.invoice.tableData.technician },
  { id: 'status', name: strings.invoice.tableData.status },
  { id: 'date', name: strings.invoice.tableData.date },
  { id: 'dueDate', name: strings.invoice.tableData.dueDate },
  { id: 'amount', name: strings.invoice.tableData.amount },
  { id: 'action', name: strings.invoice.tableData.action },
];

const getStatusColor = (status: INVOICE_STATUS): string => {
  switch (status) {
    case INVOICE_STATUS.PAID:
      return 'text-deereGreen';
    case INVOICE_STATUS.PENDING:
      return 'text-orangeCrush';
    case INVOICE_STATUS.OVER_DUE:
      return 'text-tomatoRed';
    case INVOICE_STATUS.FAILED:
      return 'text-tomatoRed';
    default:
      return 'text-SteelGray';
  }
};

export const InvoiceColumns: ColumnDef<IInvoiceData>[] = columnDefinitions.map(
  (column) => ({
    id: column.id,
    accessorKey: column.id,
    header: () => (
      <TableHeading
        classNames={cn(
          'flex font-semibold justify-start text-SteelGray text-sm',
          column.id === 'no' ? 'w-5' : '',
        )}
        text={column.name || ''}
      />
    ),
    cell: ({ row, column: currentColumn }) => {
      if (currentColumn.id === 'invoiceNo') {
        return (
          <Typography variant='md' className='flex flex-1 gap-3 items-center'>
            <span className='truncate'>
              {row.original.invoiceNumber || 'N/A'}
            </span>
          </Typography>
        );
      }
      if (currentColumn.id === 'technician') {
        return (
          <Typography variant='md' className='flex flex-1 gap-3 items-center'>
            <span className='truncate'>
              {row.original.booking.technician?.fullName || 'N/A'}
            </span>
          </Typography>
        );
      }

      if (currentColumn.id === 'status') {
        const statusColor = getStatusColor(row.original.invoiceStatus);
        return (
          <Typography variant='md' className={`font-semibold ${statusColor}`}>
            {row.original.invoiceStatus}
          </Typography>
        );
      }

      if (currentColumn.id === 'date') {
        return (
          <Typography variant='md' className='flex flex-1 gap-3 items-center'>
            <span className='truncate'>
              {new Date(row.original?.createdAt).toISOString().split('T')[0] ||
                'N/A'}
            </span>
          </Typography>
        );
      }

      if (currentColumn.id === 'dueDate') {
        return (
          <Typography variant='md' className='flex flex-1 gap-3 items-center'>
            <span className='truncate'>
              {row.original?.dueDate
                ? new Date(row.original?.dueDate).toISOString().split('T')[0]
                : 'N/A'}
            </span>
          </Typography>
        );
      }

      if (currentColumn.id === 'amount') {
        const statusColor = getStatusColor(row.original.invoiceStatus);
        return (
          <Typography variant='md' className={`font-semibold ${statusColor}`}>
            {formatPrice(row.original.total, 'FIXED')}
          </Typography>
        );
      }

      if (currentColumn.id === 'amount') {
        return (
          <div className='flex items-center justify-center'>
            <Typography variant='md'>
              {formatPrice(row.original.total, 'FIXED')}
            </Typography>
          </div>
        );
      }

      if (currentColumn.id === 'action') {
        return <DownloadInvoiceBtn invoiceId={row.original.stripeInvoiceId} />;
      }

      return (
        <Typography variant='md' className='flex flex-1'>
          {row.original[column.id as keyof IInvoiceData]?.toString() || '-'}
        </Typography>
      );
    },
    enableSorting: ['status', 'date', 'dueDate'].includes(column.id),
    sortingFn: (() => {
      switch (column.id) {
        case 'status':
          return (rowA: Row<IInvoiceData>, rowB: Row<IInvoiceData>) => {
            const statusA = rowA.original.invoiceStatus;
            const statusB = rowB.original.invoiceStatus;

            return (
              invoiceStatusPriority[
                statusA as keyof typeof invoiceStatusPriority
              ] -
              invoiceStatusPriority[
                statusB as keyof typeof invoiceStatusPriority
              ]
            );
          };
        case 'date':
        case 'dueDate':
          return (rowA: Row<IInvoiceData>, rowB: Row<IInvoiceData>) => {
            const dateA = new Date(
              rowA.original[column.id as 'dueDate'],
            ).getTime();
            const dateB = new Date(
              rowB.original[column.id as 'dueDate'],
            ).getTime();

            return dateA - dateB;
          };
        default:
          return undefined;
      }
    })(),
  }),
);
