/* eslint-disable max-lines */
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaDollarSign } from 'react-icons/fa';
import { City, Country, State } from 'country-state-city';
import { PlusCircle, Upload, X } from 'lucide-react';

import type { IAttachment } from '@/@types/booking';
import FileDropContainer from '@/components/FileDropContainer';
import ControlFormField from '@/components/FormField';
import Loader from '@/components/Loader';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LOCAL_CONSTANT, SKILL_SET } from '@/constants';
import { useGenericMutation } from '@/hooks/useMutationData';
import { PUBLIC_ROUTES } from '@/routes';
import { createTechnicianRequestFn } from '@/services/technician';
import { uploadFiles } from '@/services/uploadFile';
import { ALLOWED_FILES_TYPES, getMimeTypes } from '@/utils/common';
import { validateFile } from '@/utils/fileValidation';
import { removeTokenFromLS } from '@/utils/localstorage';
import { zodResolver } from '@hookform/resolvers/zod';

import { FilePreview } from './file-preview';
import FormDropdown from './FormDropDown';
import {
  type ITechnicianDetailsFields,
  technicianDetailsSchema,
} from './schema';

export default function TechnicianForm() {
  const [uploadingFields, setUploadingFields] = useState<{
    [key: string]: boolean;
  }>({});
  const [fileNamesMap, setFileNamesMap] = useState<{
    [key: string]: { name: string; url: string };
  }>({});

  // Refs for file inputs to reset them
  const certificateInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const experienceInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const acceptedFileTypes = ALLOWED_FILES_TYPES.split(',');
  const allowedMimeTypes = useMemo(
    () => getMimeTypes(acceptedFileTypes),
    [acceptedFileTypes],
  );

  const form = useForm<ITechnicianDetailsFields>({
    resolver: zodResolver(technicianDetailsSchema),
    defaultValues: {
      skillSet: [],
      certificatesDocs: [{ name: '', url: '' }],
      experienceDocs: [{ name: '', url: '' }],
      country: '',
      state: '',
      city: '',
      profileImage: '',
      hourlyRate: 0,
    },
    mode: 'onChange', // This will validate on change
  });

  // Get all countries
  const countries = useMemo(() => {
    return Country.getAllCountries().map((country) => ({
      value: country.isoCode,
      label: country.name,
    }));
  }, []);

  // Get states based on selected country
  const states = useMemo(() => {
    const countryCode = form.watch('country');
    if (!countryCode) return [];

    return State.getStatesOfCountry(countryCode).map((state) => ({
      value: state.isoCode,
      label: state.name,
    }));
  }, [form.watch('country')]);

  // Get cities based on selected state and country
  const cities = useMemo(() => {
    const countryCode = form.watch('country');
    const stateCode = form.watch('state');
    if (!countryCode || !stateCode) return [];

    return City.getCitiesOfState(countryCode, stateCode).map((city) => ({
      value: city.name,
      label: city.name,
    }));
  }, [form.watch('country'), form.watch('state')]);

  // Reset dependent fields when parent field changes
  const handleCountryChange = (value: string) => {
    form.setValue('country', value);
    form.setValue('state', '');
    form.setValue('city', '');
  };

  const handleStateChange = (value: string) => {
    form.setValue('state', value);
    form.setValue('city', '');
  };

  const submitRequestMutation = useGenericMutation(createTechnicianRequestFn, {
    mutationKey: ['technician-request'],
    onSuccess: (data) => {
      if (data?.status) {
        toast.success(data.message);
        removeTokenFromLS(LOCAL_CONSTANT.ONBOARDING_TOKEN);
        // redirect to login page
        window.location.href = PUBLIC_ROUTES.LOGIN;
      } else {
        toast.error(data.message);
      }
    },
  });

  const uploadFilesMutation = useGenericMutation(uploadFiles, {
    mutationKey: ['uploadFiles'],
    throwOnError: true,
    onError: (error) => {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage);
    },
  });

  const {
    fields: certificateFields,
    append: appendCertificate,
    remove: removeCertificate,
  } = useFieldArray({
    control: form.control,
    name: 'certificatesDocs',
  });

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({
    control: form.control,
    name: 'experienceDocs',
  });

  const handleRemoveCertificate = (index: number) => {
    removeCertificate(index);
    setFileNamesMap((prev) => {
      const newMap = { ...prev };
      delete newMap[`certificatesDocs.${index}`];
      // Adjust indices for remaining fields
      Object.keys(newMap).forEach((key) => {
        if (key.startsWith('certificatesDocs.')) {
          const parts = key.split('.');
          const fieldIndex = parts[1] ? Number.parseInt(parts[1]) : -1;
          if (fieldIndex > index) {
            const value = newMap[key];
            if (value) {
              newMap[`certificatesDocs.${fieldIndex - 1}`] = value;
            }
            delete newMap[key];
          }
        }
      });
      return newMap;
    });
  };

  const handleRemoveExperience = (index: number) => {
    removeExperience(index);
    setFileNamesMap((prev) => {
      const newMap = { ...prev };
      delete newMap[`experienceDocs.${index}`];
      // Adjust indices for remaining fields
      Object.keys(newMap).forEach((key) => {
        if (key.startsWith('experienceDocs.')) {
          const parts = key.split('.');
          const fieldIndex = parts[1] ? Number.parseInt(parts[1]) : -1;
          if (fieldIndex > index && newMap[key]) {
            newMap[`experienceDocs.${fieldIndex - 1}`] = newMap[key];
            delete newMap[key];
          }
        }
      });
      return newMap;
    });
  };

  const handleFileUpload = async (
    files: FileList,
    index: number,
    type: 'certificatesDocs' | 'experienceDocs',
  ) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    const [file] = fileArray;
    if (!file) return;

    const validation = validateFile(file, allowedMimeTypes);

    if (!validation.isValid) {
      toast.error(validation.error || 'Invalid file');
      return;
    }

    const fieldId = `${type}.${index}`;
    setUploadingFields((prev) => ({ ...prev, [fieldId]: true }));

    try {
      const result = await uploadFilesMutation.mutateAsync(fileArray);

      if (result.length > 0) {
        const { url, name } = result[0] as IAttachment;
        form.setValue(`${type}.${index}.url`, url, {
          shouldValidate: true,
          shouldDirty: true,
          shouldTouch: true,
        });
        setFileNamesMap((prev) => ({ ...prev, [fieldId]: { url, name } }));
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      form.setValue(`${type}.${index}.url`, '');
    } finally {
      setUploadingFields((prev) => ({ ...prev, [fieldId]: false }));
    }
  };

  const handleRemoveFile = (
    index: number,
    type: 'certificatesDocs' | 'experienceDocs',
  ) => {
    const fieldId = `${type}.${index}`;
    setFileNamesMap((prev) => ({
      ...prev,
      [fieldId]: { name: '', url: '' },
    }));
    form.setValue(`${type}.${index}.url`, '', {
      shouldValidate: true,
      shouldDirty: true,
    });

    // Reset the file input to allow re-uploading the same file
    if (type === 'certificatesDocs' && certificateInputRefs.current[index]) {
      certificateInputRefs.current[index]!.value = '';
    } else if (
      type === 'experienceDocs' &&
      experienceInputRefs.current[index]
    ) {
      experienceInputRefs.current[index]!.value = '';
    }
  };

  // Watch for changes in the profileImage field
  const profileImage = form.watch('profileImage');

  // Update form state when fileNamesMap changes
  useEffect(() => {
    if (fileNamesMap.profileImage?.url && !profileImage) {
      form.setValue('profileImage', fileNamesMap.profileImage.url, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
    }
  }, [fileNamesMap, profileImage, form]);

  function onSubmit(data: ITechnicianDetailsFields) {
    if (data) {
      const country = Country.getCountryByCode(data.country)?.name ?? '';
      const state =
        State.getStateByCodeAndCountry(data.state, data.country)?.name ?? '';
      submitRequestMutation.mutate({ ...data, country, state });
    } else {
      toast.error('Please fill in all the required fields');
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='space-y-8 w-full max-w-4xl p-6 border border-gray-200 rounded-lg bg-white'
      >
        <div className='space-y-6'>
          <div className='flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-8'>
            <div className='flex flex-col space-y-4'>
              <Controller
                name='hourlyRate'
                control={form.control}
                render={({ field: { name, onChange, value } }) => (
                  <div className='relative w-full'>
                    <FaDollarSign className='absolute z-10 top-16 left-4 text-gray-500 text-sm my-auto' />
                    <ControlFormField
                      title='Hourly Rate'
                      placeholder='Type Here'
                      type='number'
                      name={name}
                      value={value.toString()}
                      onChange={(e) => {
                        onChange(Number(e.target.value));
                      }}
                      errors={form.formState.errors}
                      className='pl-9'
                      containerClassName='mt-4'
                    />
                    <ul className='list-disc pl-5 text-xs'>
                      <li>Recommended: Based on your experience and skills</li>
                    </ul>
                  </div>
                )}
              />
            </div>
            {/* Profile Image Upload */}
            <div className='flex flex-col items-center space-y-4'>
              <div className='w-full md:w-80'>
                <Controller
                  name='profileImage'
                  control={form.control}
                  render={({
                    field: { onChange, value },
                    fieldState: { error },
                  }) => (
                    <div className='space-y-2'>
                      <FileDropContainer
                        buttonText='Upload Photo'
                        dropzoneClassName='w-full h-32 p-4'
                        defaultImage={value as string}
                        onFileChange={(file) => {
                          if (file && 'url' in file) {
                            onChange(file.url);
                          } else if (file) {
                            onChange(URL.createObjectURL(file));
                          }
                        }}
                        onRemove={() => {
                          onChange('');
                        }}
                        error={error?.message ?? ''}
                      />
                    </div>
                  )}
                />
              </div>
            </div>
          </div>

          {/* Location Fields */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <FormDropdown<ITechnicianDetailsFields>
              title='Country'
              name='country'
              options={countries}
              control={form.control}
              rules={{ required: 'Country is required' }}
              errors={form.formState.errors}
              onChange={handleCountryChange}
            />

            <FormDropdown<ITechnicianDetailsFields>
              title='State/Province'
              name='state'
              options={states}
              control={form.control}
              rules={{ required: 'State is required' }}
              errors={form.formState.errors}
              onChange={handleStateChange}
            />

            <FormDropdown<ITechnicianDetailsFields>
              title='City'
              name='city'
              options={cities}
              control={form.control}
              rules={{ required: 'City is required' }}
              errors={form.formState.errors}
            />
          </div>
        </div>

        <div className='space-y-4'>
          <FormField
            control={form.control}
            name='skillSet'
            render={() => (
              <FormItem>
                <FormLabel className='text-lg font-medium'>Skill set</FormLabel>
                <div className='grid grid-cols-3 gap-4'>
                  {Object.values(SKILL_SET).map((skill) => (
                    <FormField
                      key={skill}
                      control={form.control}
                      name='skillSet'
                      render={({ field }) => (
                        <FormItem
                          key={skill}
                          className='flex items-center space-x-2'
                        >
                          <FormControl>
                            <Checkbox
                              className='-mb-2'
                              checked={field.value?.includes(skill)}
                              onCheckedChange={(checked) => {
                                const current = field.value || [];
                                return checked
                                  ? field.onChange([...current, skill])
                                  : field.onChange(
                                      current.filter(
                                        (value) => value !== skill,
                                      ),
                                    );
                              }}
                            />
                          </FormControl>
                          <FormLabel className='font-normal'>{skill}</FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className='grid grid-cols-2 gap-8'>
          <div className='space-y-4'>
            <h3 className='text-lg font-medium'>Certifications</h3>
            {certificateFields.map((field, index) => (
              <Card key={field.id} className='p-4 space-y-4 relative'>
                {certificateFields.length > 1 && (
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    className='absolute right-2 top-2 opacity-70 hover:opacity-100'
                    onClick={() => handleRemoveCertificate(index)}
                  >
                    <X className='h-4 w-4' />
                  </Button>
                )}
                <FormField
                  control={form.control}
                  name={`certificatesDocs.${index}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Certification Name</FormLabel>
                      <FormControl>
                        <Input placeholder='Type Here' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className='space-y-2'>
                  <FormField
                    control={form.control}
                    name={`certificatesDocs.${index}.url`}
                    render={() => (
                      <FormItem>
                        <FormLabel>Attachments</FormLabel>
                        <FormControl>
                          <>
                            <Input
                              disabled={
                                uploadingFields[`certificatesDocs.${index}`]
                              }
                              type='file'
                              accept={ALLOWED_FILES_TYPES}
                              onChange={async (e) => {
                                if (e.target.files?.length) {
                                  await handleFileUpload(
                                    e.target.files,
                                    index,
                                    'certificatesDocs',
                                  );
                                }
                              }}
                              className='hidden'
                              id={`cert-file-${index}`}
                              ref={(el) => {
                                certificateInputRefs.current[index] = el;
                              }}
                            />
                            {form.watch(`certificatesDocs.${index}.url`) &&
                            fileNamesMap[`certificatesDocs.${index}`] ? (
                              <FilePreview
                                name={
                                  fileNamesMap[`certificatesDocs.${index}`]
                                    ?.name || ''
                                }
                                url={
                                  field.url ||
                                  fileNamesMap[`certificatesDocs.${index}`]
                                    ?.url ||
                                  ''
                                }
                                onRemove={() =>
                                  handleRemoveFile(index, 'certificatesDocs')
                                }
                              />
                            ) : (
                              <Label
                                htmlFor={`cert-file-${index}`}
                                className='group flex items-center gap-2 p-4 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary'
                              >
                                {uploadingFields[
                                  `certificatesDocs.${index}`
                                ] ? (
                                  <Loader color='#6666FF' />
                                ) : (
                                  <div className='flex gap-4'>
                                    <Upload className='w-4 h-4 group-hover:text-primary' />
                                    <span className='text-xs'>
                                      Upload file ({ALLOWED_FILES_TYPES})
                                    </span>
                                  </div>
                                )}
                              </Label>
                            )}
                          </>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </Card>
            ))}
            <Button
              type='button'
              variant='outline'
              className='w-full'
              onClick={() => appendCertificate({ name: '', url: '' })}
            >
              <PlusCircle className='w-4 h-4 mr-2' />
              Add More Certification
            </Button>
          </div>

          <div className='space-y-4'>
            <h3 className='text-lg font-medium'>Experience</h3>
            {experienceFields.map((field, index) => (
              <Card key={field.id} className='p-4 space-y-4 relative'>
                {experienceFields.length > 1 && (
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    className='absolute right-2 top-2 opacity-70 hover:opacity-100'
                    onClick={() => handleRemoveExperience(index)}
                  >
                    <X className='h-4 w-4' />
                  </Button>
                )}
                <FormField
                  control={form.control}
                  name={`experienceDocs.${index}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Experience Name</FormLabel>
                      <FormControl>
                        <Input placeholder='Type Here' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className='space-y-2'>
                  <FormField
                    control={form.control}
                    name={`experienceDocs.${index}.url`}
                    render={() => (
                      <FormItem>
                        <FormLabel>Attachments</FormLabel>
                        <FormControl>
                          <>
                            <Input
                              type='file'
                              accept={ALLOWED_FILES_TYPES}
                              onChange={async (e) => {
                                if (e.target.files?.length) {
                                  await handleFileUpload(
                                    e.target.files,
                                    index,
                                    'experienceDocs',
                                  );
                                }
                              }}
                              className='hidden'
                              id={`exp-file-${index}`}
                              ref={(el) => {
                                experienceInputRefs.current[index] = el;
                              }}
                            />
                            {form.watch(`experienceDocs.${index}.url`) &&
                            fileNamesMap[`experienceDocs.${index}`] ? (
                              <FilePreview
                                name={
                                  fileNamesMap[`experienceDocs.${index}`]
                                    ?.name || ''
                                }
                                url={
                                  field.url ||
                                  fileNamesMap[`experienceDocs.${index}`]
                                    ?.url ||
                                  ''
                                }
                                onRemove={() =>
                                  handleRemoveFile(index, 'experienceDocs')
                                }
                              />
                            ) : (
                              <Label
                                htmlFor={`exp-file-${index}`}
                                className='group flex items-center gap-2 p-4 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary'
                              >
                                {uploadingFields[`experienceDocs.${index}`] ? (
                                  <Loader color='#6666FF' />
                                ) : (
                                  <div className='flex gap-4'>
                                    <Upload className='w-4 h-4 group-hover:text-primary' />
                                    <span className='text-xs'>
                                      Upload file ({ALLOWED_FILES_TYPES})
                                    </span>
                                  </div>
                                )}
                              </Label>
                            )}
                          </>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </Card>
            ))}
            <Button
              type='button'
              variant='outline'
              className='w-full'
              onClick={() => appendExperience({ name: '', url: '' })}
            >
              <PlusCircle className='w-4 h-4 mr-2' />
              Add More Experience
            </Button>
          </div>
        </div>

        <div className='flex w-full justify-end items-center'>
          <Button
            type='submit'
            className='min-w-52 ml-full'
            disabled={
              submitRequestMutation.isPending || !form.formState.isDirty
            }
          >
            {submitRequestMutation.isPending ? (
              <div className='flex items-center gap-2'>
                <Loader color='#ffffff' />
                <span>Submitting...</span>
              </div>
            ) : (
              'Submit'
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
