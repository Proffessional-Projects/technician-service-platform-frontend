/* eslint-disable no-nested-ternary */
import React, { useState } from 'react';

import PDFIcon from '@/assets/svgs/pdfIcon.svg';
import { strings } from '@/locales';
import { ActionButton } from '@/pages/Chat/ChatArea/AttachmentPreview';
import { handleDownloadUrl } from '@/utils/common';

import Loader from './Loader';
import { Typography } from './Typography';

interface AttachmentPreviewProps {
  attachments: { url: string; name: string }[];
}

const AttachmentPreview: React.FC<AttachmentPreviewProps> = ({
  attachments,
}) => {
  const staticText = strings.attachmentComponent;
  const [isLoading, setIsLoading] = useState(false);
  const isImage = (fileName: string) => /\.(jpg|jpeg|png)$/i.test(fileName);

  return (
    <div>
      <div className='flex flex-wrap gap-2'>
        {attachments.length === 0 ? (
          <Typography className='text-gray-500 text-sm'>
            {staticText.noAttachment}
          </Typography>
        ) : (
          attachments.map(({ url, name }) => (
            <div
              key={url}
              className='relative flex flex-col items-center justify-center w-16'
            >
              <div className='w-16 h-16 rounded overflow-hidden bg-gray-200 shadow hover:shadow-md transition duration-200 group flex items-center justify-center'>
                <ActionButton
                  action='Download'
                  onClick={async () => {
                    setIsLoading(true);
                    await handleDownloadUrl(url, name);
                    setIsLoading(false);
                  }}
                />
                {isLoading ? (
                  <Loader color='#6666FF' />
                ) : !isImage(name) ? (
                  <img
                    // eslint-disable-next-line no-nested-ternary
                    src={PDFIcon}
                    alt={`file-${name}`}
                    className='size-8'
                  />
                ) : (
                  <img
                    src={url}
                    alt={name}
                    className='w-full h-full object-cover'
                  />
                )}
              </div>
              <span className='mt-1 text-xs text-SteelGray text-center truncate w-full'>
                {name}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AttachmentPreview;
