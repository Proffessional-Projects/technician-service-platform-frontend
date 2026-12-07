import React from 'react';
import { UseFormReturn } from 'react-hook-form';

import { IEditUser, IUser } from '@/@types/auth';

import AccountInfo from './AccountInfo';
import EditProfileForm from './EditProfileForm';

interface PersonalInformationProps {
  form: UseFormReturn<IEditUser>;
  currentProfile: IUser | null;
}

const PersonalInformation: React.FC<PersonalInformationProps> = ({
  form,
  currentProfile,
}) => {
  const {
    formState: { errors },
    control,
    watch,
  } = form;

  return (
    <div className='space-y-6'>
      <AccountInfo currentProfile={currentProfile} />
      <EditProfileForm
        control={control}
        errors={errors}
        watch={watch}
        data={currentProfile as IEditUser}
      />
    </div>
  );
};

export default PersonalInformation;
