/* eslint-disable max-lines */
import { IInvoiceData, INVOICE_STATUS } from '@/@types/invoice';
import TableHeading from '@/components/Table/TableHeading';
import { Typography } from '@/components/Typography';
import { ADMIN_PORTAL } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import ActionsCell from '@/pages/UserManagement/components/ActionCell';
import { getLocalDate } from '@/utils/dateTime';
import { formatPrice } from '@/utils/helpers';
import { ColumnDef, Row } from '@tanstack/react-table';

const { tableData } = strings.invoice;

const columnDefinitions = [
  { id: 'invID', name: tableData.invoiceNo },
  { id: 'customerName', name: tableData.customer },
  { id: 'technicianName', name: tableData.technician },
  { id: 'amount', name: tableData.amount },
  { id: 'status', name: tableData.status },
  { id: 'paymentMethod', name: tableData.paymentMethod },
  { id: 'dueDate', name: tableData.dueDate },
  { id: 'viewDetails', name: tableData.action },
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

const textDisplayColumns = columnDefinitions.map((column) => ({
  id: column.id,
  accessorKey: column.id,
  header: () => (
    <TableHeading
      classNames='flex font-semibold text-black text-sm'
      text={column.name || '-'}
    />
  ),
  cell: ({ row }: { row: Row<IInvoiceData> }) => {
    let cellValue = '';
    switch (column.id) {
      case 'invID':
        cellValue = row.original?.invoiceNumber || '';
        break;
      case 'customerName':
        cellValue = row.original?.booking?.customer?.fullName || '';
        break;
      case 'technicianName':
        cellValue = row.original?.booking?.technician?.fullName || '';
        break;
      case 'amount':
        cellValue = formatPrice(row.original.total, 'FIXED');
        break;
      case 'status':
        cellValue = row.original.invoiceStatus || '';
        break;
      case 'dueDate':
        cellValue = getLocalDate(row.original.dueDate, 'MMMM D, YYYY') || '-';
        break;
      case 'paymentMethod':
        cellValue = row.original.stripeInvoiceId || '';
        break;
      default:
        cellValue =
          row.original[column.id as keyof IInvoiceData]?.toString() || '';
    }

    const isEmpty = !cellValue.trim();
    const displayValue = isEmpty ? '-' : cellValue;

    const renderCellContent = () => {
      if (column.id === 'amount') {
        return (
          <Typography
            variant='md'
            className={cn('flex flex-1 text-primary justify-center')}
          >
            {displayValue}
          </Typography>
        );
      } else if (column.id === 'status') {
        const statusColor = getStatusColor(displayValue as INVOICE_STATUS);
        return (
          <Typography variant='md' className={`font-semibold ${statusColor}`}>
            {displayValue}
          </Typography>
        );
      } else if (column.id === 'dueDate') {
        return (
          <Typography
            variant='md'
            className={cn('flex flex-1 justify-center truncate')}
          >
            {getLocalDate(displayValue, 'MMMM D, YYYY') || '-'}
          </Typography>
        );
      } else if (column.id === 'viewDetails') {
        return (
          <div className='flex justify-center items-center'>
            <ActionsCell
              id={row.original.id}
              url={row.original.invoiceUrl as string}
              userJob={ADMIN_PORTAL.INVOICE}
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
  enableSorting: ['amount', 'status', 'dueDate'].includes(column.id),
  sortingFn: (() => {
    switch (column.id) {
      case 'amount':
        return (rowA: Row<IInvoiceData>, rowB: Row<IInvoiceData>) => {
          const amountA = rowA.original.total || 0;
          const amountB = rowB.original.total || 0;
          return amountA - amountB;
        };
      case 'status':
        return (rowA: Row<IInvoiceData>, rowB: Row<IInvoiceData>) => {
          const statusA = rowA.original.invoiceStatus;
          const statusB = rowB.original.invoiceStatus;
          return statusA.localeCompare(statusB);
        };
      case 'dueDate':
        return (rowA: Row<IInvoiceData>, rowB: Row<IInvoiceData>) => {
          const dateA = new Date(rowA.original.dueDate).getTime();
          const dateB = new Date(rowB.original.dueDate).getTime();
          return dateA - dateB;
        };
      default:
        return undefined;
    }
  })(),
}));
export const AdminInvoiceColumns = (): ColumnDef<IInvoiceData>[] => {
  return [...textDisplayColumns];
};
