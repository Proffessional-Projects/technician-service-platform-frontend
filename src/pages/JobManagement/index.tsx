import React, { useEffect, useState } from 'react';
import { IoFilter } from 'react-icons/io5';

import { IAllBookingResponse, IBookingResponse } from '@/@types/booking';
import { ISearchResponse } from '@/@types/search';
import { DataTable } from '@/components/DataTable';
import { ExportButton } from '@/components/ExportButton';
import ReactDropdown from '@/components/ReactDropdown';
import SearchBar from '@/components/SearchBar';
import TablePagination from '@/components/Table/TablePagination';
import { Typography } from '@/components/Typography';
import { filterAdminOptions, ROWS_PER_PAGE } from '@/constants';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { getAllBookings, getAllBookingsForExport } from '@/services/booking';
import { exportToCSV } from '@/utils/csvExport';
import { getExportData } from '@/utils/exportData';

import { JobManagementColumns } from './components/columns';

const JobManagement = () => {
  const staticText = strings.booking;
  const [pageIndex, setPageIndex] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [filteredBookings, setFilteredBookings] =
    useState<ISearchResponse<IBookingResponse> | null>(null);
  const [exportLoading, setExportLoading] = useState(false);

  const columns = JobManagementColumns();

  const { data, isLoading } = useGenericQuery<IAllBookingResponse | null>(
    ['getAllBookings', pageIndex + 1],
    () =>
      getAllBookings(pageIndex + 1, ROWS_PER_PAGE, '', {
        sortBy: 'createdAt',
        sortOrder: 'desc',
      }),
    { enabled: !isSearching },
  );

  const handleSearchResults = (
    results: ISearchResponse<IBookingResponse> | null,
  ) => {
    if (!searchText && isSearching) {
      setPageIndex(0);
      setFilteredBookings(null);
      setIsSearching(false);
      return;
    }

    if (!results) {
      setFilteredBookings(null);
      setIsSearching(false);
      return;
    }

    setFilteredBookings(results);
    setIsSearching(true);
  };

  const getBookingsData = () => {
    if (isSearching) {
      return filteredBookings?.items ?? [];
    }

    if (!data?.bookings) {
      return [];
    }

    return Array.isArray(data.bookings) ? data.bookings : [data.bookings];
  };

  const currentData = getBookingsData();
  const currentPageCount = isSearching
    ? (filteredBookings?.meta.totalPages ?? 0)
    : (data?.totalPages ?? 0);

  const handleExportCSV = async (exportType: 'current' | 'all') => {
    // eslint-disable-next-line prefer-destructuring
    const timestamp = new Date().toISOString().split('T')[0];
    const isFiltered = Boolean(isSearching && searchText);

    setExportLoading(true);
    try {
      const { data: exportData, filenamePart } =
        await getExportData<IBookingResponse>(exportType, {
          entityName: 'bookings',
          currentData,
          searchText,
          pageIndex,
          totalPages: currentPageCount ?? 1,
          isFiltered,
          getAllItems: () =>
            getAllBookingsForExport().then((response) => ({
              bookings: response?.bookings ?? null,
            })),
          responseKey: 'bookings',
        });

      const filename = `jobs_${filenamePart}_${timestamp}`;
      exportToCSV(columns, exportData, 'job', filename);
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
        <Typography variant='subheading'>{staticText.jobManagement}</Typography>
        <ExportButton
          onExport={handleExportCSV}
          loading={exportLoading}
          disabled={searchLoading || isLoading || !currentData.length}
        />
      </div>
      <div className='flex flex-col md:flex-row justify-start md:justify-between items-start md:items-center gap-2 flex-wrap md:flex-nowrap'>
        <div className='flex-1 w-full md:min-w-0'>
          <SearchBar<IBookingResponse>
            entity='bookings'
            searchText={searchText}
            setSearchText={setSearchText}
            placeholder={staticText.search}
            containerClassName='h-10 w-full'
            onSearchResults={handleSearchResults}
            page={pageIndex + 1}
            setSearchLoading={setSearchLoading}
          />
        </div>
        <div className='min-w-36 self-end md:flex-shrink-0'>
          <ReactDropdown
            name='filter'
            options={filterAdminOptions}
            placeholder='Filter List'
            placeholderIcon={<IoFilter />}
            isRequired={false}
            onChange={() => {}}
            dropdownIndicatorClassName='text-SteelGray'
            className='my-0'
            borderRadius='12px'
          />
        </div>
      </div>

      <DataTable
        headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
        cellClassName='border-b border-borderColor'
        columns={columns}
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

export default JobManagement;
