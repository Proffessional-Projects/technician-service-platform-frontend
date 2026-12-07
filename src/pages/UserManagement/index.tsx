/* eslint-disable max-lines */
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { ISearchResponse } from '@/@types/search';
import { DataTable } from '@/components/DataTable';
import { ExportButton } from '@/components/ExportButton';
import SearchBar from '@/components/SearchBar';
import TablePagination from '@/components/Table/TablePagination';
import { Typography } from '@/components/Typography';
import { ScrollArea } from '@/components/ui/scrollArea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ROWS_PER_PAGE, USER_TYPE } from '@/constants';
import { USER_STATUS } from '@/constants/dashboard';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import {
  approveTechnician,
  getAllUsers,
  getAllUsersForExport,
  getSuspendedUsers,
  TableDataUserType,
} from '@/services/profile';
import { formatToTitleCase } from '@/utils/common';
import { exportToCSV } from '@/utils/csvExport';
import { getExportData } from '@/utils/exportData';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { UserManagementColumns } from './components/columns';
import { TechnicianApprovalDialog } from './components/TechnicianApprovalDialog';

const UserManagement = () => {
  const staticText = strings.userManagement;
  const [activeTab, setActiveTab] = useState<USER_TYPE | USER_STATUS>(
    USER_TYPE.TECHNICIAN,
  );
  const [pageIndex, setPageIndex] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [filteredUsers, setFilteredUsers] =
    useState<ISearchResponse<TableDataUserType> | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [selectedTechnician, setSelectedTechnician] =
    useState<TableDataUserType | null>(null);

  const queryClient = useQueryClient();

  const columns = UserManagementColumns();

  const { data, isLoading } = useGenericQuery(
    ['getAllUsers', pageIndex + 1, activeTab],
    () => {
      if (activeTab === USER_STATUS.SUSPENDED) {
        return getSuspendedUsers();
      }
      return getAllUsers(
        activeTab as USER_TYPE,
        ROWS_PER_PAGE,
        {
          sortBy: 'createdAt',
          sortOrder: 'desc',
        },
        pageIndex + 1,
      );
    },
    { enabled: !isSearching },
  );

  const approveMutation = useMutation({
    mutationFn: (technicianId: string) => approveTechnician(technicianId),
    onSuccess: () => {
      toast.success('Technician has been approved successfully.');
      setSelectedTechnician(null);
      queryClient.invalidateQueries({ queryKey: ['getAllUsers'] });
      queryClient.invalidateQueries({ queryKey: ['technicianVerification'] });
    },
    onError: (error) => {
      console.error('Error approving technician:', error);
      toast.error('Failed to approve technician. Please try again.');
    },
  });

  useEffect(() => {
    const handleApproveTechnician = (event: CustomEvent<TableDataUserType>) => {
      setSelectedTechnician(event.detail);
    };

    window.addEventListener(
      'APPROVE_TECHNICIAN',
      handleApproveTechnician as EventListener,
    );
    return () => {
      window.removeEventListener(
        'APPROVE_TECHNICIAN',
        handleApproveTechnician as EventListener,
      );
    };
  }, []);

  const handleApproveTechnician = async () => {
    if (!selectedTechnician) return;
    await approveMutation.mutateAsync(selectedTechnician.id);
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value as USER_TYPE);
    setPageIndex(0);
    setSearchText('');
    setFilteredUsers(null);
    setIsSearching(false);
  };

  const handleSearchResults = (
    results: ISearchResponse<TableDataUserType> | null,
  ) => {
    if (!searchText && isSearching) {
      setPageIndex(0);
      setFilteredUsers(null);
      setIsSearching(false);
      return;
    }

    if (!results) {
      setFilteredUsers(null);
      setIsSearching(false);
      return;
    }

    setFilteredUsers(results);
    setIsSearching(true);
  };

  const getCurrentData = () => {
    if (isSearching) {
      return filteredUsers?.items ?? [];
    }
    if (activeTab === USER_STATUS.SUSPENDED) {
      return data?.users ?? [];
    }
    return activeTab === USER_TYPE.CUSTOMER
      ? (data?.customers ?? [])
      : (data?.technicians ?? []);
  };

  const currentData = getCurrentData();
  const currentPageCount = isSearching
    ? (filteredUsers?.meta.totalPages ?? 0)
    : (data?.pagination?.totalPages ?? 0);

  const handleExportCSV = async (exportType: 'current' | 'all') => {
    // eslint-disable-next-line prefer-destructuring
    const timestamp = new Date().toISOString().split('T')[0];
    const isFiltered = Boolean(isSearching && searchText);

    setExportLoading(true);
    try {
      const { data: exportData, filenamePart } =
        await getExportData<TableDataUserType>(exportType, {
          entityName: 'users',
          currentData,
          searchText,
          pageIndex,
          totalPages: currentPageCount ?? 1,
          isFiltered,
          filters: {
            role: activeTab,
          },
          getAllItems: () =>
            getAllUsersForExport(activeTab as USER_TYPE).then((response) => {
              const result =
                activeTab === USER_TYPE.CUSTOMER
                  ? response?.customers
                  : response?.technicians;
              return result ? { users: result } : null;
            }),
          responseKey: 'users',
        });

      const filename = `jobs_${filenamePart}_${timestamp}`;
      exportToCSV(columns, exportData, 'user', filename);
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
        <Typography variant='subheading'>{staticText.title}</Typography>
        <ExportButton
          onExport={handleExportCSV}
          loading={exportLoading}
          disabled={searchLoading || isLoading || !currentData.length}
        />
      </div>

      <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-2 flex-wrap md:flex-nowrap'>
        <div className='flex-1 w-full md:min-w-0'>
          <SearchBar
            entity='users'
            searchText={searchText}
            setSearchText={setSearchText}
            placeholder={staticText.search}
            containerClassName='h-10 w-full'
            onSearchResults={handleSearchResults}
            page={pageIndex + 1}
            setSearchLoading={setSearchLoading}
            filters={{
              ...(activeTab === USER_STATUS.SUSPENDED
                ? {
                    isSuspended: true,
                  }
                : { role: activeTab }),
            }}
          />
        </div>
      </div>

      <div>
        <Tabs
          defaultValue={USER_TYPE.TECHNICIAN}
          value={activeTab}
          onValueChange={handleTabChange}
        >
          <TabsList className='flex overflow-x-scroll scrollbarHidden'>
            <TabsTrigger value={USER_TYPE.TECHNICIAN}>
              {formatToTitleCase(USER_TYPE.TECHNICIAN)}
            </TabsTrigger>
            <TabsTrigger value={USER_TYPE.CUSTOMER}>
              {formatToTitleCase(USER_TYPE.CUSTOMER)}
            </TabsTrigger>
            <TabsTrigger value={USER_STATUS.SUSPENDED}>
              {formatToTitleCase(USER_STATUS.SUSPENDED)}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <ScrollArea className='h-full'>
        <Tabs
          defaultValue={USER_TYPE.TECHNICIAN}
          value={activeTab}
          onValueChange={handleTabChange}
          className='flex-grow'
        >
          <TabsContent value={USER_TYPE.CUSTOMER}>
            <DataTable
              headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
              cellClassName='border-b border-borderColor'
              columns={columns}
              data={currentData}
              pageCount={currentPageCount}
              loading={isLoading || searchLoading}
            />
          </TabsContent>
          <TabsContent value={USER_TYPE.TECHNICIAN}>
            <DataTable
              headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
              cellClassName='border-b border-borderColor'
              columns={columns}
              data={currentData}
              pageCount={currentPageCount}
              loading={isLoading || searchLoading}
            />
          </TabsContent>
          <TabsContent value={USER_STATUS.SUSPENDED}>
            <DataTable
              headClassName='first:rounded-l-xl last:rounded-r-xl border border-lightGrey'
              cellClassName='border-b border-borderColor'
              columns={columns}
              data={currentData}
              pageCount={currentPageCount}
              loading={isLoading || searchLoading}
            />
          </TabsContent>
        </Tabs>
      </ScrollArea>
      {(data?.pagination || filteredUsers?.meta?.totalPages) && (
        <TablePagination
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
          totalPages={currentPageCount}
        />
      )}
      <TechnicianApprovalDialog
        technician={selectedTechnician}
        open={Boolean(selectedTechnician)}
        onClose={() => setSelectedTechnician(null)}
        onApprove={handleApproveTechnician}
        loading={approveMutation.isPending}
      />
    </div>
  );
};

export default UserManagement;
