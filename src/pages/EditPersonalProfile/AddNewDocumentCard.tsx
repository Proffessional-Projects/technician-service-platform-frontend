import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { IDocument } from '@/@types/dummyTypes';
import Attachments from '@/components/Attachment';
import FormField from '@/components/FormField';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { strings } from '@/locales';

import { DOCUMENT_TYPE } from './components/AddDocument';

const AddNewDocumentCard = () => {
  const { documentType, id } = useParams();
  const staticText = strings.editPersonalInfo;
  const [, setIsEditing] = useState(!!id); // isEditing
  const navigate = useNavigate();

  const {
    handleSubmit,
    reset,
    control,

    formState: { errors },
  } = useForm<IDocument>({
    mode: 'onChange',
    defaultValues: {
      name: '',
      attachments: [],
    },
  });

  // Will remove console after API Integration
  const onSubmit = (data: IDocument) => {
    if (id) {
      console.log('Document updated successfully');
    } else {
      console.log('New Document Submitted:', data);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    reset();
    navigate(-1);
  };

  // Add loading with API Integration
  // if (loading) return <p>Loading document...</p>;

  return (
    <div className='flex flex-col gap-2 ml-6 mt-4'>
      <Typography variant='subheading'>
        {id ? staticText.edit : staticText.add}{' '}
        {documentType === DOCUMENT_TYPE.CERTIFICATION
          ? staticText.certifications
          : staticText.experiences}
      </Typography>
      <div className='max-w-xl rounded-lg border border-gray-200 bg-white p-6 shadow-md'>
        {id ? (
          <Typography className='font-semibold text-lg'>
            {documentType === DOCUMENT_TYPE.CERTIFICATION
              ? staticText.certification
              : staticText.experience}{' '}
            {id}
          </Typography>
        ) : null}
        <div className='flex flex-col gap-2'>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              control={control}
              name='name'
              render={({ field: { name, onChange, value } }) => (
                <FormField
                  title={staticText.name}
                  placeholder='Type Here'
                  name={name}
                  value={value}
                  onChange={onChange}
                  errors={errors}
                  labelClassName='font-semibold'
                />
              )}
            />
            <Controller
              control={control}
              name='attachments'
              render={({ field }) => (
                <Attachments
                  maxAttachments={1}
                  onAttachmentsChange={field.onChange}
                />
              )}
            />
            <div className='grid grid-cols-1 md:grid-cols-2 gap-2 pt-2'>
              <Button
                variant='outline'
                className='text-primary'
                onClick={handleCancel}
              >
                {staticText.cancel}
              </Button>
              <Button type='submit'>{staticText.save}</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddNewDocumentCard;
