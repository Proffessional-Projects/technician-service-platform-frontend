import React from 'react';
import { BsDownload } from 'react-icons/bs';

import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { strings } from '@/locales';

interface ExportButtonProps {
  onExport: (type: 'current' | 'all') => void;
}

export const ExportButton: React.FC<ExportButtonProps> = ({ onExport }) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant='outline' className='min-w-24 md:min-w-36 rounded-xl'>
        <div className='flex justify-between items-center gap-2'>
          <Typography variant='sm' className='text-primary'>
            {strings.invoice.exportCSV}
          </Typography>
          <BsDownload className='w-8 h-8 text-primary' />
        </div>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem onClick={() => onExport('current')}>
        Export Current View
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => onExport('all')}>
        Export All Data
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);
