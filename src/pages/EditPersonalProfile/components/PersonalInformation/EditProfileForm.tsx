import React from 'react';
import {
  Control,
  Controller,
  FieldErrors,
  UseFormWatch,
} from 'react-hook-form';

import { IEditUser, IUser } from '@/@types/auth';
import FileDropContainer from '@/components/FileDropContainer';
import { getProfileFormFields } from '@/constants/profile';
import SignUpFormField from '@/pages/Auth/components/SignUpFormField';

interface EditProfileFormProps {
  control: Control<IEditUser>;
  errors: FieldErrors<IEditUser>;
  watch: UseFormWatch<IEditUser>;
  data: IEditUser;
}

const EditProfileForm: React.FC<EditProfileFormProps> = ({
  control,
  errors,
  watch,
  data,
}) => {
  return (
    <div className='space-y-4'>
      <Controller
        name='profileImage'
        control={control}
        render={({
          field: { onChange },
        }: {
          field: { onChange: (value: string) => void };
        }) => (
          <FileDropContainer
            buttonText='Upload Photo'
            dropzoneClassName='w-full h-20 p-2'
            defaultImage={watch('profileImage') as string}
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
            error={errors.profileImage?.message ?? ''}
          />
        )}
      />

      <div className='space-y-4'>
        <h3 className='text-md font-semibold mb-2 text-gray-700'>
          Edit Profile
        </h3>
        <div className='space-y-4'>
          {getProfileFormFields(data as IUser).map(({ field, placeholder }) => (
            <SignUpFormField
              key={field}
              name={field as keyof IEditUser}
              control={control}
              errors={errors}
              placeholder={placeholder}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EditProfileForm;
