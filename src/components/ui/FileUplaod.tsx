/* eslint-disable max-lines */
import React, { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

import { IAttachment } from '@/@types/booking';
import AddImage from '@/assets/svgs/AddImage.svg';
import PDFIcon from '@/assets/svgs/pdfIcon.svg';
import Trash from '@/assets/svgs/trash.svg';
import { useGenericMutation } from '@/hooks/useMutationData';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { uploadFiles } from '@/services/uploadFile';
import { getMimeTypes } from '@/utils/common';

import CircularLoader from '../ClipLoader';
import { Typography } from '../Typography';

interface AttachmentsProps {
  title?: string;
  isRequired?: boolean;
  labelClassName?: string;
  maxAttachments?: number;
  onAttachmentsChange?: (attachment: IAttachment) => void;
  acceptedFileTypes?: string[] | string;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const FileUpload: FC<AttachmentsProps> = ({
  title,
  isRequired = false,
  labelClassName,
  maxAttachments = 10,
  onAttachmentsChange,
  // acceptedFileTypes = '.jpg,.jpeg,.png,.pdf',
  acceptedFileTypes = ['.jpg', '.jpeg', '.png', '.pdf'],
}) => {
  const [error, setError] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<IAttachment[]>([]);
  const staticText = strings.attachmentComponent;

  const { mutateAsync, isPending } = useGenericMutation(uploadFiles, {
    mutationKey: ['uploadFiles'],
    throwOnError: true,
    onError: (error) => {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage);
    },
  });

  useEffect(() => {
    if (onAttachmentsChange && uploadedFiles.length > 0) {
      // Pass the first attachment to parent callback
      onAttachmentsChange(uploadedFiles[0] as IAttachment);
    }
  }, [uploadedFiles, onAttachmentsChange]);

  // Generate accept config for react-dropzone based on allowed file types.
  const acceptConfig = useMemo(
    () =>
      getMimeTypes(
        Array.isArray(acceptedFileTypes)
          ? acceptedFileTypes
          : [acceptedFileTypes],
      ).reduce((acc, mimeType) => ({ ...acc, [mimeType]: [] }), {}),
    [acceptedFileTypes],
  );
  const allowedMimeTypes = useMemo(
    () => Object.keys(acceptConfig),
    [acceptConfig],
  );

  const onDrop = useCallback(
    async (files: File[]) => {
      setError(null);

      // Check if adding files exceeds maxAttachments count.
      if (uploadedFiles.length + files.length > maxAttachments) {
        setError(
          `${staticText.maxSizeLimitExceeded} - allowed ${maxAttachments}`,
        );
        return;
      }

      // Validate each file for type and size.
      for (const file of files) {
        if (!allowedMimeTypes.includes(file.type)) {
          setError('Invalid file type');
          return;
        }
        if (file.size > MAX_FILE_SIZE) {
          setError('File is too large. Maximum size is 5MB');
          return;
        }
      }

      try {
        const results = await mutateAsync(files);
        setUploadedFiles((prev) => [...prev, ...results]);
      } catch (err) {
        setError(staticText.uploadFailed);
      }
    },
    [
      uploadedFiles,
      maxAttachments,
      staticText.maxSizeLimitExceeded,
      staticText.uploadFailed,
      allowedMimeTypes,
      mutateAsync,
    ],
  );

  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop,
    noClick: true,
    accept: acceptConfig,
    multiple: true,
  });

  const handleDeleteAttachment = (url: string) => {
    setUploadedFiles((prev) =>
      prev.filter((attachment) => attachment.url !== url),
    );
    if (onAttachmentsChange) {
      onAttachmentsChange(
        uploadedFiles.filter(
          (attachment) => attachment.url !== url,
        )[0] as IAttachment,
      );
    }
  };

  const getFileExtension = (fileName: string) =>
    fileName?.split('.').pop()?.toLowerCase();
  const isPdfFile = (fileName: string) => getFileExtension(fileName) === 'pdf';

  return (
    <div>
      <Typography
        className={cn('block text-black px-1 text-sm mb-2', labelClassName)}
      >
        {title || staticText.attachment}
        {isRequired && <span className='text-tomatoRed'>*</span>}
      </Typography>
      <div className='flex flex-col gap-5'>
        <div className='flex flex-wrap gap-5'>
          {uploadedFiles.length < maxAttachments && (
            <div {...getRootProps()}>
              <div
                className='flex w-16 h-16 border border-dashed rounded items-center justify-center cursor-pointer'
                onClick={open}
              >
                <input disabled={isPending} {...getInputProps()} />
                {isPending ? (
                  <CircularLoader color='#D9D9D9' />
                ) : (
                  <img src={AddImage} alt={staticText.addAttachment} />
                )}
              </div>
            </div>
          )}
          {uploadedFiles.map(({ url, name }) => (
            <div
              key={url}
              className='relative flex flex-col items-center justify-center w-16'
            >
              <div className='w-16 h-16 rounded overflow-hidden bg-gray-200 shadow hover:shadow-md transition duration-200 group flex items-center justify-center'>
                {isPdfFile(name) ? (
                  <img
                    src={PDFIcon}
                    alt={staticText.pdfAttachment}
                    className='w-8 h-8 object-contain'
                  />
                ) : (
                  <img
                    src={url}
                    alt={name}
                    className='w-full h-full object-cover'
                  />
                )}
                <button
                  className='absolute flex items-center justify-center w-5 h-5 bg-white rounded-md shadow'
                  onClick={() => handleDeleteAttachment(url)}
                >
                  <img
                    src={Trash}
                    alt={staticText.attachment}
                    className='w-3 h-3 object-cover'
                  />
                </button>
              </div>
              <span className='mt-1 text-xs text-SteelGray text-center truncate w-full'>
                {name}
              </span>
            </div>
          ))}
        </div>
        {error && <div className='text-red-500 text-sm'>{error}</div>}
      </div>
    </div>
  );
};

export default FileUpload;
