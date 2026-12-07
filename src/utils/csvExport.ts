import { download, generateCsv, mkConfig } from 'export-to-csv';

import { DATA_HEADER_MAP, DATA_PATH_MAP, EntityType } from '@/constants/mapper';
import { getNestedProperty } from '@/utils/parser';
import { ColumnDef } from '@tanstack/react-table';

import { getLocalDate } from './dateTime';

const csvConfig = mkConfig({
  fieldSeparator: ',',
  decimalSeparator: '.',
  useKeysAsHeaders: true,
});

/**
 * Convert array data to CSV format and trigger download
 * @param columns Table column definitions
 * @param data Array of data to convert
 * @param entity Type of entity being exported (invoice, user, job)
 * @param filename Name of the file to download (without .csv extension)
 */
export const exportToCSV = <T>(
  columns: ColumnDef<T, unknown>[],
  data: T[],
  entity: EntityType,
  filename: string = 'export',
) => {
  // Filter out action/select columns
  const exportColumns = columns.filter(
    (col) =>
      col.id !== 'select' && col.id !== 'action' && col.id !== 'viewDetails',
  );

  // Create a new array with only the data we want to export
  const exportData = data.map((item) => {
    const row: Record<string, string | number | boolean | null> = {};
    exportColumns.forEach((col) => {
      if (col.id) {
        const path =
          DATA_PATH_MAP[entity][
            col.id as keyof (typeof DATA_PATH_MAP)[typeof entity]
          ] || col.id;
        const headerName =
          DATA_HEADER_MAP[entity][
            col.id as keyof (typeof DATA_HEADER_MAP)[typeof entity]
          ] || col.id;
        const value = getNestedProperty(item, path) ?? null;

        // Handle special cases
        if (
          value &&
          typeof value === 'string' &&
          value.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/)
        ) {
          row[headerName] = getLocalDate(value, 'MMMM D, YYYY') || '';
        } else if (value !== null && typeof value === 'object') {
          row[headerName] = JSON.stringify(value);
        } else if (
          typeof value === 'string' ||
          typeof value === 'number' ||
          typeof value === 'boolean' ||
          value === null
        ) {
          row[headerName] = value;
        } else {
          row[headerName] = String(value);
        }
      }
    });
    return row;
  });

  // Generate and download CSV
  const config = {
    ...csvConfig,
    filename,
  };

  const csv = generateCsv(config)(exportData);
  download(config)(csv);
};
