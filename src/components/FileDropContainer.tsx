/* eslint-disable no-nested-ternary */
import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';

import { IAttachment } from '@/@types/booking';
import { useGenericMutation } from '@/hooks/useMutationData';
import { getCleanFileName } from '@/lib/utils';
import { strings } from '@/locales';
import { uploadFiles } from '@/services/uploadFile';
import { ALLOWED_PROFILE_TYPES, getMimeTypes } from '@/utils/common';
import { validateFile } from '@/utils/fileValidation';

import { Button } from './ui/button';
import { Input } from './ui/input';
import Loader from './Loader';
import { Typography } from './Typography';

interface Props {
  fileSize?: number;
  dropzoneClassName?: string;
  uploadingDivClassName?: string;
  progress?: number;
  buttonText?: string;
  defaultImage?: string | null;
  onFileChange?: (file: IAttachment | null) => void;
  onRemove?: () => void;
  error: string;
}

const FileDropContainer: React.FC<Props> = ({
  dropzoneClassName,
  uploadingDivClassName,
  buttonText,
  defaultImage,
  onFileChange,
  onRemove,
  error,
}) => {
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const staticText = strings.editPersonalInfo;
  const allowedFileTypes = ALLOWED_PROFILE_TYPES.split(',');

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

  // useEffect(() => {
  //   if (!selectedFile && defaultImageProp) {
  //     const fileData = { url: defaultImageProp } as IAttachment;
  //     setSelectedFile(fileData);
  //   }
  // }, [defaultImageProp, selectedFile]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file, allowedMimeTypes);
    if (!validation.isValid) {
      toast.error(validation.error || 'Invalid file');
      e.target.value = '';

      return;
    }

    try {
      setIsUploading(true);
      const result = await uploadFilesMutation.mutateAsync([file]);
      if (result && result.length > 0 && result[0]) {
        const uploadedFile = { url: result[0].url, name: result[0].name };
        // setSelectedFile(uploadedFile);
        onFileChange?.(uploadedFile);
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      e.target.value = '';
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = () => {
    // setSelectedFile(null);
    onFileChange?.(null);
    onRemove?.();

    const inputElement = document.getElementById(
      'profile-upload',
    ) as HTMLInputElement;
    inputElement.value = '';
  };

  return (
    <div className={`flex items-center gap-2 ${dropzoneClassName}`}>
      {defaultImage ? (
        <img
          src={defaultImage}
          className='size-14 md:size-16 rounded-full aspect-auto'
          alt='Profile'
        />
      ) : (
        <div
          className={
            'w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center border-grimGrey text-mouseGrey'
          }
        >
          <Typography variant='sm' className='z-10 text-center px-1'>
            {isUploading ? <Loader /> : buttonText || staticText.file}
          </Typography>
        </div>
      )}

      <div className='flex flex-col flex-grow'>
        <div
          className={`flex items-center justify-between cursor-pointer p-2 pb-0 ${uploadingDivClassName}`}
        >
          <div>
            <label htmlFor='profile-upload' className='cursor-pointer'>
              <Input
                id='profile-upload'
                type='file'
                className='hidden'
                accept={ALLOWED_PROFILE_TYPES}
                onChange={handleFileUpload}
              />
              <Button
                type='button' // Prevents the button from submitting the form
                variant={'outline'}
                className='text-mouseGrey truncate h-7 text-sm py-0 font-medium bg-gray-200 border-grimGrey'
                onClick={() =>
                  document.getElementById('profile-upload')?.click()
                }
              >
                {getCleanFileName(defaultImage || '', 10) || 'Choose File'}
              </Button>
            </label>

            {defaultImage && (
              <Button
                variant={'link'}
                className='text-red-500 text-sm font-medium hover:underline'
                onClick={() => {
                  handleRemoveFile();
                }}
              >
                {staticText.delete}
              </Button>
            )}
          </div>
        </div>
        <Typography variant='sm' className='text-gray-500 mt-1'>
          {staticText.fileSizeLimit}
        </Typography>
        {error && (
          <Typography className='text-destructive text-xs'>{error}</Typography>
        )}
      </div>
    </div>
  );
};

export default FileDropContainer;
