import React, { useEffect, useState } from 'react';
import { BsDownload } from 'react-icons/bs';
import { IoCloseOutline } from 'react-icons/io5';

import { IAttachment } from '@/@types/chat';
import DocxIcon from '@/assets/svgs/docxIcon.svg';
import PDFIcon from '@/assets/svgs/pdfIcon.svg';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';

interface Props {
  attachment: IAttachment;
  onRemoveAttachment?: () => void;
  isLoading?: boolean;
}

export const ActionButton: React.FC<{
  action: 'Remove' | 'Download';
  onClick?: () => void;
  isFile?: boolean;
}> = ({ action, onClick, isFile }) => (
  <Button
    type='button'
    size='icon'
    className={cn('absolute size-5 hidden group-hover:flex bg-SteelGray', {
      'size-8': action === 'Download',
      'right-[2%] top-[20%]': isFile,
      '-right-1 -top-1': action === 'Remove',
    })}
    onClick={onClick}
  >
    {action === 'Remove' ? (
      <IoCloseOutline />
    ) : (
      <BsDownload className='text-base' />
    )}
  </Button>
);

const AttachmentPreview: React.FC<Props> = ({
  attachment,
  onRemoveAttachment,
  isLoading,
}) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (attachment?.url) {
      setPreviewUrl(attachment?.url);
    } else {
      setPreviewUrl(null);
    }
  }, [attachment]);

  const handleDownload = () => {
    if (!attachment?.url) return;

    const link = document.createElement('a');
    link.href = attachment.url;
    link.target = '_blank';
    link.setAttribute('download', attachment.name || 'downloaded_file'); // Optional: Sets filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const fileName = attachment?.name || '';
  const isPdf = fileName.toLowerCase().endsWith('.pdf');
  const isDocx = fileName.toLowerCase().endsWith('.docx');
  const isImage = (fileName: string) => /\.(jpg|jpeg|png)$/i.test(fileName);
  const action = onRemoveAttachment ? 'Remove' : 'Download';

  return !isImage(fileName) ? (
    <div className='relative flex p-1 rounded-lg w-48 h-12 lg:w-56 gap-2 items-center lg:h-16 group shrink-0 bg-black/5'>
      {!isLoading ? (
        <ActionButton
          action={action}
          onClick={onRemoveAttachment || handleDownload}
          isFile
        />
      ) : null}
      <img
        // eslint-disable-next-line no-nested-ternary
        src={isPdf ? PDFIcon : isDocx ? DocxIcon : DocxIcon}
        alt={`file-${fileName}`}
        className='size-8'
      />
      <div className='flex flex-col w-full'>
        <Typography className='md:text-sm font-bold truncate w-36 lg:w-40 leading-none'>
          {fileName}
        </Typography>
      </div>
    </div>
  ) : (
    <div className='relative lg:size-20 size-16 bg-black/5 group shrink-0 rounded-xl'>
      {!isLoading ? (
        <ActionButton
          action={action}
          onClick={onRemoveAttachment || handleDownload}
        />
      ) : null}
      {previewUrl ? (
        <img
          src={previewUrl}
          alt={`attachment-${fileName}`}
          className='w-full h-full object-cover rounded-xl p-1'
        />
      ) : (
        <Typography className='text-center md:text-[10px] text-[10px]'>
          {strings.chatScreen.noPreview}
        </Typography>
      )}
    </div>
  );
};

export default AttachmentPreview;
