import React from 'react';
import { BsDownload } from 'react-icons/bs';
import { ImSpinner8 } from 'react-icons/im';

import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ExportButtonProps {
  onExport: (type: 'current' | 'all') => void;
  loading?: boolean;
  disabled?: boolean;
}

export const ExportButton: React.FC<ExportButtonProps> = ({
  onExport,
  loading = false,
  disabled = false,
}) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button
        variant='outline'
        className='min-w-24 md:min-w-36 rounded-xl'
        disabled={loading || disabled}
      >
        <div className='flex justify-between items-center gap-2'>
          <Typography variant='sm' className='text-primary'>
            Export CSV
          </Typography>
          {loading ? (
            <ImSpinner8 className='w-8 h-8 text-primary animate-spin' />
          ) : (
            <BsDownload className='w-8 h-8 text-primary' />
          )}
        </div>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem onClick={() => onExport('current')} disabled={loading}>
        Export Current View
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => onExport('all')} disabled={loading}>
        Export All Data
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);
