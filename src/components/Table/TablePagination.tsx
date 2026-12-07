import React from 'react';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Table } from '@tanstack/react-table';

interface Props<TData> {
  tableState?: Table<TData> | null;
  pageIndex: number;
  setPageIndex: (page: number) => void;
  totalPages: number;
}

const TablePagination = <TData,>({
  pageIndex,
  setPageIndex,
  totalPages,
}: Props<TData>) => {
  const indexButtonCount = 5;
  const showEllipseAndLastPageIndex =
    totalPages > indexButtonCount && totalPages - pageIndex > 4;

  const getIndexes = () => {
    const indexes = [];
    const minPageIndex = 0;

    if (pageIndex <= 2) {
      // Show first 3 pages
      for (let i = minPageIndex; i < Math.min(3, totalPages); i++) {
        indexes.push(i);
      }
    } else if (pageIndex >= totalPages - 3) {
      // Show last 3 pages
      for (
        let i = Math.max(minPageIndex, totalPages - 3);
        i < totalPages;
        i++
      ) {
        indexes.push(i);
      }
    } else {
      // Show current page and surrounding pages
      for (
        let i = Math.max(minPageIndex, pageIndex - 1);
        i <= Math.min(pageIndex + 1, totalPages - 1);
        i++
      ) {
        indexes.push(i);
      }
    }

    return indexes;
  };

  const handleGoToPreviousPage = () => {
    if (pageIndex > 0) {
      setPageIndex(pageIndex - 1);
    }
  };

  const handleGoToIndex = (selectedPageIndex: number) => {
    setPageIndex(selectedPageIndex);
  };

  const handleGoToNextPage = () => {
    if (pageIndex < totalPages - 1) {
      setPageIndex(pageIndex + 1);
    }
  };

  if (totalPages < 2) return null;

  return (
    <div className='flex justify-center items-center w-full'>
      <div className='flex justify-center self-end'>
        <Pagination>
          <PaginationContent>
            <PaginationPrevious
              onClick={handleGoToPreviousPage}
              disabled={pageIndex === 0}
              className='cursor-pointer'
            />
            {getIndexes().map((index) => (
              <PaginationItem key={index}>
                <PaginationLink
                  isActive={pageIndex === index}
                  onClick={() => handleGoToIndex(index)}
                >
                  {index + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            {showEllipseAndLastPageIndex && (
              <>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink
                    isActive={pageIndex === totalPages - 1}
                    onClick={() => handleGoToIndex(totalPages - 1)}
                  >
                    {totalPages}
                  </PaginationLink>
                </PaginationItem>
              </>
            )}
            <PaginationNext
              onClick={handleGoToNextPage}
              disabled={pageIndex === totalPages - 1}
              className='cursor-pointer'
            />
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default TablePagination;
