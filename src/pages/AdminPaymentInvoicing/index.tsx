import React, { useEffect, useState } from 'react';

import { IInvoiceData } from '@/@types/invoice';
import { ISearchResponse } from '@/@types/search';
import { DataTable } from '@/components/DataTable';
import { ExportButton } from '@/components/ExportButton';
import SearchBar from '@/components/SearchBar';
import TablePagination from '@/components/Table/TablePagination';
import { Typography } from '@/components/Typography';
import { ROWS_PER_PAGE } from '@/constants';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { getAllInvoices, getAllInvoicesForExport } from '@/services/invoices';
import { exportToCSV } from '@/utils/csvExport';
import { getExportData } from '@/utils/exportData';

import { AdminInvoiceColumns } from './components/columns';

const AdminInvoicing = () => {
  const staticText = strings.invoice;
  const [pageIndex, setPageIndex] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [filteredInvoices, setFilteredInvoices] =
    useState<ISearchResponse<IInvoiceData> | null>(null);

  const { data, isLoading } = useGenericQuery(
    ['getAllInvoices', pageIndex + 1],
    () =>
      getAllInvoices(pageIndex + 1, ROWS_PER_PAGE, '', {
        sortBy: 'createdAt',
        sortOrder: 'desc',
      }),
    { enabled: !isSearching },
  );

  const handleSearchResults = (
    results: ISearchResponse<IInvoiceData> | null,
  ) => {
    if (!searchText && isSearching) {
      setPageIndex(0);
      setFilteredInvoices(null);
      setIsSearching(false);
      return;
    }

    if (!results) {
      setFilteredInvoices(null);
      setIsSearching(false);
      return;
    }

    setFilteredInvoices(results);
    setIsSearching(true);
  };

  const getInvoicesData = () => {
    if (isSearching) {
      return filteredInvoices?.items ?? [];
    }
    return data?.invoices ?? [];
  };

  const currentData = getInvoicesData();
  const currentPageCount = isSearching
    ? (filteredInvoices?.meta.totalPages ?? 0)
    : (data?.totalPages ?? 0);

  const handleExportCSV = async (exportType: 'current' | 'all') => {
    // eslint-disable-next-line prefer-destructuring
    const timestamp = new Date().toISOString().split('T')[0];
    const isFiltered = Boolean(isSearching && searchText);

    setExportLoading(true);
    try {
      const { data: exportData, filenamePart } =
        await getExportData<IInvoiceData>(exportType, {
          entityName: 'bookingInvoices',
          currentData,
          searchText,
          pageIndex,
          totalPages: currentPageCount ?? 1,
          isFiltered,
          getAllItems: () =>
            getAllInvoicesForExport().then((response) => ({
              bookingInvoices: response?.invoices ?? null,
            })),
          responseKey: 'bookingInvoices',
        });

      const filename = `jobs_${filenamePart}_${timestamp}`;
      exportToCSV(AdminInvoiceColumns(), exportData, 'invoice', filename);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExportLoading(false);
    }
  };

  useEffect(() => {
    if (searchText) {
      setPageIndex(0);
    }
  }, [searchText]);

  return (
    <div className='flex flex-col gap-2 h-full'>
      <div className='flex justify-between gap-2'>
        <Typography variant='subheading'>
          {staticText.paymentAndInvoicing}
        </Typography>
        <ExportButton
          onExport={handleExportCSV}
          loading={exportLoading}
          disabled={searchLoading || isLoading || !currentData.length}
        />
      </div>
      <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-2 flex-wrap md:flex-nowrap'>
        <div className='flex-1 w-full md:min-w-0'>
          <SearchBar<IInvoiceData>
            entity='bookingInvoices'
            searchText={searchText}
            setSearchText={setSearchText}
            placeholder={staticText.search}
            containerClassName='h-10 w-full'
            onSearchResults={handleSearchResults}
            page={pageIndex + 1}
            setSearchLoading={setSearchLoading}
          />
        </div>
      </div>

      <DataTable
        headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
        cellClassName='border-b border-borderColor'
        columns={AdminInvoiceColumns()}
        data={currentData}
        pageCount={currentPageCount}
        loading={isLoading || searchLoading}
      />

      {currentPageCount > 1 && (
        <TablePagination
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
          totalPages={currentPageCount}
        />
      )}
    </div>
  );
};

export default AdminInvoicing;
