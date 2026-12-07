import StarRating from '@/components/StarRating';
import TableHeading from '@/components/Table/TableHeading';
import { Typography } from '@/components/Typography';
import { ADMIN_PORTAL } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { TableDataUserType } from '@/services/profile';
import { ColumnDef, Row } from '@tanstack/react-table';

import ActionsCell from './ActionCell';

const { tableData } = strings.userManagement;

type TechnicianDataType = TableDataUserType & { ratings?: number };
type UserDataType = TableDataUserType | TechnicianDataType;

const columnDefinitions = [
  { id: 'name', name: tableData.name },
  { id: 'email', name: tableData.email },
  { id: 'status', name: tableData.status },
  { id: 'jobs', name: tableData.jobs },
  { id: 'ratings', name: tableData.ratings },
];

export const enum VERIFICATION_STATUS {
  VERIFIED = 'Verified',
  NOT_VERIFIED = 'Not Verified',
}

const VERIFICATION_STATUS_COLORS = {
  [VERIFICATION_STATUS.NOT_VERIFIED]:
    'text-tomatoRed bg-tomatoRed border-tomatoRed',
  [VERIFICATION_STATUS.VERIFIED]: 'text-blue bg-blue border-blue',
};

const textDisplayColumns = columnDefinitions.map((column) => ({
  id: column.id,
  accessorKey: column.id,
  header: () => (
    <TableHeading
      classNames={`flex font-semibold text-black text-sm ${column.id === 'createdDate' ? 'w-40' : 'w-fit'}}`}
      text={column.name || '-'}
    />
  ),
  cell: ({ row }: { row: Row<UserDataType> }) => {
    let cellValue = '';
    switch (column.id) {
      case 'name':
        cellValue = (row.original?.name as string) || '';
        break;
      case 'email':
        cellValue = row.original?.email || '';
        break;
      case 'status':
        cellValue = row.original.status
          ? VERIFICATION_STATUS.VERIFIED
          : VERIFICATION_STATUS.NOT_VERIFIED;
        break;
      case 'jobs':
        cellValue = (row.original.name as string) || '';
        break;
      default:
        cellValue =
          row.original[column.id as keyof TableDataUserType]?.toString() || '';
    }

    const isEmpty = !cellValue.trim();
    const displayValue = isEmpty ? '-' : cellValue;

    const renderCellContent = () => {
      if (column.id === 'status') {
        return (
          <Typography
            variant='md'
            className={cn(
              'flex flex-1 justify-center truncate w-32 py-1 mx-auto border bg-opacity-10 rounded-lg',
              VERIFICATION_STATUS_COLORS[
                row.original.status
                  ? VERIFICATION_STATUS.VERIFIED
                  : VERIFICATION_STATUS.NOT_VERIFIED
              ] || 'text-gray-600 bg-gray-50',
            )}
          >
            {displayValue}
          </Typography>
        );
      } else if (column.id === 'ratings') {
        const rating = (row.original as TechnicianDataType).ratings || 0;
        return <StarRating staticRating={rating} />;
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
  enableSorting: ['status', 'ratings'].includes(column.id),
  sortingFn: (() => {
    switch (column.id) {
      case 'status':
        return (rowA: Row<UserDataType>, rowB: Row<UserDataType>) => {
          const statusA = rowA.original.status;
          const statusB = rowB.original.status;
          return Number(statusA) - Number(statusB);
        };
      case 'ratings':
        return (rowA: Row<UserDataType>, rowB: Row<UserDataType>) => {
          const ratingA = (rowA.original as TechnicianDataType).ratings || 0;
          const ratingB = (rowB.original as TechnicianDataType).ratings || 0;
          return ratingA - ratingB;
        };
      default:
        return undefined;
    }
  })(),
}));

export const UserManagementColumns = (): ColumnDef<UserDataType>[] => {
  return [
    ...textDisplayColumns,
    {
      id: 'actions',
      header: () => (
        <TableHeading
          classNames='flex font-semibold text-black text-sm w-fit'
          text={tableData.action}
        />
      ),
      cell: ({ row }) => {
        const user = row.original;
        console.log('user', user);

        return (
          <div className='flex items-center gap-2 justify-start'>
            <ActionsCell
              id={user.id}
              user={user as TableDataUserType}
              userJob={ADMIN_PORTAL.USER}
              isSuspended={user.isSuspended}
            />
          </div>
        );
      },
    },
  ];
};
