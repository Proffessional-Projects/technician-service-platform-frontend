/* eslint-disable max-lines */
import React, { FC, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { IoCloseOutline } from 'react-icons/io5';

import { IAttachment } from '@/@types/booking';
import AddImage from '@/assets/svgs/AddImage.svg';
import PDFIcon from '@/assets/svgs/pdfIcon.svg';
import { useGenericMutation } from '@/hooks/useMutationData';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { uploadFiles } from '@/services/uploadFile';
import { getMimeTypes } from '@/utils/common';
import { validateFile } from '@/utils/fileValidation';

import { Input } from './ui/input';
import Loader from './Loader';
import { Typography } from './Typography';

interface AttachmentsProps {
  title?: string;
  isRequired?: boolean;
  labelClassName?: string;
  maxAttachments?: number;
  onAttachmentsChange?: (attachments: IAttachment[]) => void;
  acceptedFileTypes?: string[] | string;
}

const ALLOWED_FILE_TYPES = '.jpg,.jpeg,.png,.pdf';

const Attachments: FC<AttachmentsProps> = ({
  title,
  isRequired = false,
  labelClassName,
  maxAttachments = 5,
  onAttachmentsChange,
}) => {
  const allowedFileTypes = ALLOWED_FILE_TYPES.split(',');
  const staticText = strings.attachmentComponent;
  const [attachments, setAttachments] = useState<IAttachment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const allowedMimeTypes = useMemo(
    () => getMimeTypes(allowedFileTypes),
    [allowedFileTypes],
  );
  const uploadFilesMutation = useGenericMutation(uploadFiles, {
    mutationKey: ['uploadFiles'],
    throwOnError: true,
    onError: (error) => {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage);
    },
  });

  const handleFileUpload = async (files: FileList) => {
    if (attachments.length >= maxAttachments) {
      toast.error(`You can only upload up to ${maxAttachments} files.`);
      return;
    }

    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    const validFiles = fileArray.filter((file) => {
      const validation = validateFile(file, allowedMimeTypes);
      if (!validation.isValid) {
        toast.error(validation.error || 'Invalid file');
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    try {
      setIsLoading(true);
      const result = await uploadFilesMutation.mutateAsync(validFiles);
      if (result && result.length > 0) {
        const newAttachments = [
          ...attachments,
          ...result.map(({ url, name }) => ({ url, name })),
        ].slice(0, maxAttachments);

        setAttachments(newAttachments);
        onAttachmentsChange?.(newAttachments);
      }
    } catch (error) {
      console.error('Error uploading files:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleRemoveFile = (index: number) => {
    const updatedAttachments = attachments.filter((_, i) => i !== index);
    setAttachments(updatedAttachments);
    onAttachmentsChange?.(updatedAttachments);
  };
  const isImage = (fileName: string) => /\.(jpg|jpeg|png)$/i.test(fileName);

  return (
    <div>
      <Typography
        className={cn('block text-black px-1 text-sm mt-5', labelClassName)}
      >
        {title || staticText.attachment}
        {isRequired && <span className='text-tomatoRed'>*</span>}
      </Typography>
      <div className='flex flex-wrap gap-2'>
        <div className='flex w-12 md:w-16 h-12 md:h-16 border border-dashed rounded items-center justify-center cursor-pointer'>
          <label className='flex w-16 h-16 border border-dashed rounded items-center justify-center cursor-pointer'>
            <Input
              type='file'
              multiple
              className='hidden'
              accept={ALLOWED_FILE_TYPES}
              onChange={(e) => {
                if (e.target.files?.length) {
                  handleFileUpload(e.target.files);
                }
              }}
            />
            {isLoading ? (
              <Loader color='#9A9A9A' />
            ) : (
              <img src={AddImage} alt={staticText.addAttachment} />
            )}
          </label>
        </div>

        <div className='flex flex-wrap gap-2'>
          {attachments.map((file, index) => (
            <div
              key={index}
              className='relative flex flex-col items-center justify-center w-12 md:w-16'
            >
              <div className='w-12 md:w-16 h-12 md:h-16 rounded overflow-hidden bg-gray-200 shadow hover:shadow-md transition duration-200 group flex items-center justify-center'>
                {!isImage(file.name) ? (
                  <img
                    src={PDFIcon}
                    alt={staticText.pdfAttachment}
                    className='w-8 h-8 object-contain'
                  />
                ) : (
                  <img
                    src={file.url}
                    alt={file.name}
                    className='w-full h-full object-cover'
                  />
                )}
                <button
                  className='absolute size-5 hidden group-hover:flex bg-SteelGray -top-2 -right-2 w-5 h-5 items-center justify-center rounded-lg shadow-md transition duration-200'
                  onClick={() => handleRemoveFile(index)}
                >
                  <IoCloseOutline className='text-white' />
                </button>
              </div>
              <span className='mt-1 text-xs text-SteelGray text-center truncate w-full'>
                {file.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Attachments;
