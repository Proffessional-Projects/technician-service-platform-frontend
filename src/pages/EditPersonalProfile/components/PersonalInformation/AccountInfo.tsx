import React from 'react';

import { IUser } from '@/@types/auth';

interface AccountInfoProps {
  currentProfile: IUser | null;
}

const AccountInfo: React.FC<AccountInfoProps> = ({ currentProfile }) => {
  const renderStaticField = (label: string, value: string | undefined) => (
    <div className='mb-2 break-words'>
      <p className='text-sm font-semibold text-gray-600'>{label}</p>
      <p className='text-sm text-gray-800'>{value || '-'}</p>
    </div>
  );

  return (
    <div className='mb-6'>
      <h3 className='text-md font-semibold mb-2 text-gray-700'>
        Account Information
      </h3>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-md'>
        {renderStaticField('Email', currentProfile?.email)}
        {renderStaticField('Full Name', currentProfile?.profile?.fullName)}
        {renderStaticField('Phone Number', currentProfile?.phoneNumber)}
        {renderStaticField('Account Type', currentProfile?.role)}
      </div>
    </div>
  );
};

export default AccountInfo;
