import { XIcon } from 'lucide-react';

import PDFIcon from '@/assets/svgs/pdfIcon.svg';
import { Button } from '@/components/ui/button';

interface FilePreviewProps {
  name: string;
  url: string;
  onRemove: () => void;
}

export function FilePreview({ name, url, onRemove }: FilePreviewProps) {
  const isImage = /\.(jpg|jpeg|png)$/i.test(name);

  return (
    <div className='flex items-center gap-2 p-2 rounded-lg border group'>
      <div className='relative flex flex-col items-center justify-center w-16'>
        <div className='w-16 h-16 rounded overflow-hidden bg-gray-200 shadow hover:shadow-md transition duration-200 group flex items-center justify-center'>
          {!isImage ? (
            <img
              src={PDFIcon || '/placeholder.svg'}
              alt='PDF file'
              className='w-8 h-8 object-contain'
            />
          ) : (
            <img
              src={url || '/placeholder.svg'}
              alt={name}
              className='w-full h-full object-cover'
            />
          )}
        </div>
      </div>
      <span className='mt-1 text-xs text-gray-600 text-center truncate flex-1'>
        {name}
      </span>
      <Button
        type='button'
        variant='ghost'
        size='icon'
        className='opacity-0 group-hover:opacity-100 transition-opacity'
        onClick={onRemove}
      >
        <XIcon className='w-4 h-4' />
      </Button>
    </div>
  );
}
