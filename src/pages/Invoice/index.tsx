import React, { useState } from 'react';

import { IInvoiceData } from '@/@types/invoice';
import { DataTable } from '@/components/DataTable';
import TablePagination from '@/components/Table/TablePagination';
import { Typography } from '@/components/Typography';
import { ScrollArea } from '@/components/ui/scrollArea';
import { INVOICE_ROWS_PER_PAGE, ROWS_PER_PAGE } from '@/constants';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { getAllInvoices } from '@/services/invoices';
import { Table } from '@tanstack/react-table';

import { InvoiceColumns } from './components/columns';

const Invoice = () => {
  const staticText = strings.invoice;

  const [tableState, setTableState] = useState<Table<IInvoiceData> | null>(
    null,
  );
  const [pageIndex, setPageIndex] = useState(0);

  const { data: tableData, isLoading } = useGenericQuery(
    ['getAllBookings', pageIndex + 1],
    () =>
      getAllInvoices(pageIndex + 1, ROWS_PER_PAGE, '', {
        sortBy: 'createdAt',
        sortOrder: 'desc',
      }),
    { enabled: true },
  );

  const totalRows = tableData?.invoices?.length || 0;
  const shouldPaginate = totalRows > INVOICE_ROWS_PER_PAGE;
  const paginatedData = shouldPaginate
    ? tableData?.invoices.slice(
        pageIndex * INVOICE_ROWS_PER_PAGE,
        (pageIndex + 1) * INVOICE_ROWS_PER_PAGE,
      )
    : tableData?.invoices;

  return (
    <div className='flex flex-col h-full'>
      <div className='flex justify-between'>
        <Typography variant='heading'>{staticText.title}</Typography>
      </div>
      <ScrollArea className='h-full'>
        <div className='flex-grow size-full border-b '>
          <DataTable
            headClassName='bg-snowFlake first:rounded-l-xl last:rounded-r-xl'
            cellClassName='border-b border-signalWhite'
            columns={InvoiceColumns}
            data={paginatedData || []}
            setTablesState={setTableState}
            loading={isLoading}
            pageCount={
              shouldPaginate ? Math.ceil(totalRows / INVOICE_ROWS_PER_PAGE) : 0
            }
          />
        </div>
      </ScrollArea>

      {shouldPaginate && (
        <TablePagination
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
          tableState={tableState}
          totalPages={0}
        />
      )}
    </div>
  );
};

export default Invoice;
