import { ISearchParams } from '@/@types/search';
import { ROWS_PER_PAGE } from '@/constants';
import { searchEntities } from '@/services/search';

interface ExportDataConfig<T> {
  entityName: string;
  currentData: T[];
  searchText: string;
  pageIndex: number;
  totalPages: number;
  isFiltered: boolean;
  getAllItems?: () => Promise<{ [key: string]: T | T[] | null } | null>;
  responseKey?: string;
  customSearchParams?: Partial<ISearchParams>;
  filters?: Record<string, string>;
}

export const getExportData = async <T>(
  exportType: 'current' | 'all',
  config: ExportDataConfig<T>,
): Promise<{ data: T[]; filenamePart: string }> => {
  let exportData: T[] = [];
  let filenamePart = 'all';

  if (exportType === 'current') {
    exportData = config.currentData;
    filenamePart = config.isFiltered ? 'filtered' : 'current';
  } else if (config.isFiltered) {
    const searchParams: Omit<ISearchParams, 'entity'> = {
      search: config.searchText,
      page: config.pageIndex + 1,
      limit: ROWS_PER_PAGE * config.totalPages,
      mode: 'contains',
      tokenize: true,
      sortOrder: 'desc',
      filters: config.filters,
      ...config.customSearchParams,
    };

    const searchResults = await searchEntities<T>(
      config.entityName,
      searchParams,
    );

    if (!searchResults?.items) {
      exportData = [];
    } else {
      exportData = Array.isArray(searchResults.items)
        ? searchResults.items
        : [searchResults.items];
    }
  } else if (config.getAllItems) {
    const allData = await config.getAllItems();
    if (allData) {
      const key = config.responseKey ?? Object.keys(allData)[0];
      if (key && allData[key]) {
        const items = allData[key];
        exportData = Array.isArray(items) ? items : [items as T];
      }
    }
  }

  return { data: exportData, filenamePart };
};
