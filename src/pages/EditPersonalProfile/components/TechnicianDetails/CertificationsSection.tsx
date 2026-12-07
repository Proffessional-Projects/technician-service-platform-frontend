/* eslint-disable max-lines */
import React, { useMemo } from 'react';
import {
  Control,
  Controller,
  FieldErrors,
  UseFormSetValue,
} from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Trash2, Upload } from 'lucide-react';

import { IEditUser } from '@/@types/auth';
import { IAttachment } from '@/@types/booking';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useGenericMutation } from '@/hooks/useMutationData';
import { uploadFiles } from '@/services/uploadFile';
import { ALLOWED_FILES_TYPES, getMimeTypes } from '@/utils/common';
import { validateFile } from '@/utils/fileValidation';

import { getSrcForUrl } from '../common/utils';

interface CertificationsSectionProps {
  control: Control<IEditUser>;
  errors: FieldErrors<IEditUser>;
  setValue: UseFormSetValue<IEditUser>;
}

const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  control,
  errors,
  setValue,
}) => {
  const uploadFilesMutation = useGenericMutation(uploadFiles, {
    mutationKey: ['uploadFiles'],
    throwOnError: true,
    onError: (error) => {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage);
    },
  });

  const allowedMimeTypes = useMemo(
    () => getMimeTypes(ALLOWED_FILES_TYPES.split(',')),
    [ALLOWED_FILES_TYPES],
  );

  const removeCertification = (index: number, value: IAttachment[]) => {
    const newCerts = [...value];
    newCerts.splice(index, 1);
    setValue('technician.certificatesDocs', newCerts, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number,
    value: IAttachment[],
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const validation = validateFile(file, allowedMimeTypes);
      if (!validation.isValid) {
        toast.error(validation.error || 'Invalid file');
        event.target.value = ''; // Reset file input on error

        return;
      }
      // Show loading toast
      const loadingToast = toast.loading('Uploading file...');

      // Upload file
      const response = await uploadFilesMutation.mutateAsync([file]);

      if (response?.[0]?.url) {
        setValue(`technician.certificatesDocs.${index}.url`, response[0].url, {
          shouldValidate: true,
          shouldDirty: true,
          shouldTouch: true,
        });
        value[index]!.url = response[0].url;
        toast.success('File uploaded successfully');
      }

      // Dismiss loading toast
      toast.dismiss(loadingToast);
    } catch (error) {
      event.target.value = ''; // Reset file input on error
      console.error('File upload failed:', error);
    }
  };

  return (
    <div className='space-y-4'>
      <h3 className='text-lg font-semibold'>Certifications</h3>
      <Controller
        name='technician.certificatesDocs'
        control={control}
        render={({ field }) => (
          <div className='space-y-4'>
            {field.value?.map((cert, index) => {
              return (
                <div
                  key={index}
                  className='relative border rounded-lg p-4 space-y-4'
                >
                  {field.value.length > 1 && (
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      className='absolute top-2 right-2 text-gray-500 hover:text-red-500'
                      onClick={() => removeCertification(index, field.value)}
                      disabled={uploadFilesMutation.isPending}
                    >
                      <Trash2 className='h-4 w-4' />
                    </Button>
                  )}
                  <div>
                    <label className='text-sm font-medium'>
                      Certification Name
                    </label>
                    <Input
                      value={cert.name}
                      onChange={(e) => {
                        const newCerts = [...field.value];
                        newCerts[index] = { ...cert, name: e.target.value };
                        setValue('technician.certificatesDocs', newCerts, {
                          shouldDirty: true,
                          shouldTouch: true,
                          shouldValidate: true,
                        });
                      }}
                      placeholder='Enter certification name'
                      className='mt-1'
                    />

                    {errors.technician?.certificatesDocs?.[index]?.name && (
                      <p className='text-red-600 text-xs mt-1'>
                        {
                          errors.technician.certificatesDocs[index].name
                            .message as string
                        }
                      </p>
                    )}
                  </div>

                  <div>
                    <label className='text-sm font-medium'>Attachments</label>
                    <div className='mt-2'>
                      {!cert.url ? (
                        <div className='border-2 border-dashed border-gray-200 rounded-lg p-4'>
                          <label
                            htmlFor={`file-upload-${index}`}
                            className='cursor-pointer'
                          >
                            <div className='flex items-center justify-center gap-2 text-gray-500'>
                              <Upload className='h-4 w-4' />
                              <span>Upload file (.jpg, .jpeg, .png, .pdf)</span>
                            </div>
                            <input
                              id={`file-upload-${index}`}
                              type='file'
                              className='hidden'
                              accept={ALLOWED_FILES_TYPES}
                              onChange={(e) =>
                                handleFileChange(e, index, field.value)
                              }
                              disabled={uploadFilesMutation.isPending}
                            />
                          </label>
                        </div>
                      ) : (
                        <div className='flex items-center gap-2 p-2 border rounded'>
                          <img
                            src={getSrcForUrl(cert.url)}
                            alt={cert.name}
                            className='h-12 w-12 object-cover'
                          />
                          <Button
                            variant='ghost'
                            size='sm'
                            className='ml-auto'
                            onClick={() => {
                              const newCerts = [...field.value];
                              newCerts[index] = { ...cert, url: '' };
                              setValue(
                                'technician.certificatesDocs',
                                newCerts,
                                {
                                  shouldDirty: true,
                                  shouldTouch: true,
                                  shouldValidate: true,
                                },
                              );
                            }}
                            disabled={uploadFilesMutation.isPending}
                          >
                            <Upload className='h-4 w-4' />
                            Change
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            <Button
              type='button'
              variant='outline'
              className='w-full flex items-center justify-center gap-2'
              onClick={() => {
                setValue(
                  'technician.certificatesDocs',
                  [...(field.value || []), { name: '', url: '' }],
                  {
                    shouldDirty: true,
                    shouldTouch: true,
                    shouldValidate: true,
                  },
                );
              }}
              disabled={uploadFilesMutation.isPending}
            >
              <Plus className='h-4 w-4' />
              Add More Certification
            </Button>

            {errors.technician?.certificatesDocs && (
              <span className='text-sm text-destructive'>
                {errors.technician.certificatesDocs.message}
              </span>
            )}
          </div>
        )}
      />
    </div>
  );
};

export default CertificationsSection;
