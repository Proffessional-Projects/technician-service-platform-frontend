import React from 'react';

import ProfileAvatar from '@/components/ProfileAvatar';
import { USER_TYPE } from '@/constants';
import { TableDataUserType } from '@/services/profile';

interface UserInfoField {
  label: string;
  value: string | number | boolean;
  colorClass?: string;
  formatter?: (value: boolean) => string;
}

interface ExtendedTableDataUserType extends TableDataUserType {
  suspendedAt?: string;
  suspendedBy?: string;
  suspensionReason?: string;
}

const formatters = {
  status: (value: boolean) => (value ? 'Active' : 'Inactive'),
  accountStatus: (isSuspended: boolean) =>
    isSuspended ? 'Suspended' : 'Active',
  verificationStatus: (value: boolean) => (value ? 'Verified' : 'Not Verified'),
};

const getUserInfoFields = (
  user: ExtendedTableDataUserType,
  isSuspended: boolean,
): UserInfoField[] => {
  const fields: UserInfoField[] = [
    { label: 'Name', value: user.name },
    { label: 'Email', value: user.email },
    { label: 'Role', value: user.role },
    { label: 'Jobs', value: user.jobs },
    {
      label: 'Status',
      value: user.status,
      formatter: formatters.status,
    },
    {
      label: 'Account Status',
      value: isSuspended,
      formatter: formatters.accountStatus,
      colorClass: isSuspended ? 'text-red-500' : 'text-green-500',
    },
  ];

  if (user.role === USER_TYPE.TECHNICIAN) {
    fields.push({
      label: 'Verification Status',
      value: user.verifiedByAdmin || false,
      formatter: formatters.verificationStatus,
      colorClass: user.verifiedByAdmin ? 'text-green-500' : 'text-red-500',
    });
  }

  if (isSuspended) {
    if (user.suspendedAt) {
      fields.push({
        label: 'Suspended At',
        value: new Date(user.suspendedAt).toLocaleString(),
        colorClass: 'text-red-500',
      });
    }
    if (user.suspensionReason) {
      fields.push({
        label: 'Suspension Reason',
        value: user.suspensionReason,
        colorClass: 'text-red-500',
      });
    }
  }

  return fields;
};

const renderFieldValue = (field: UserInfoField): string => {
  if (field.formatter && typeof field.value === 'boolean') {
    return field.formatter(field.value);
  }
  return String(field.value) || '-';
};

const UserInfo = ({
  user,
  isSuspended,
}: {
  user: ExtendedTableDataUserType;
  isSuspended: boolean;
}) => {
  const fields = getUserInfoFields(user, isSuspended);
  return (
    <div className='mt-2 space-y-3'>
      <div className='flex items-center justify-center mb-4'>
        <ProfileAvatar
          src={user?.profileImage || ''}
          name={user.name}
          className='w-20 h-20'
          avatarClassName='w-20 h-20'
        />
      </div>
      <div className='grid grid-cols-2 gap-4'>
        {fields.map((field) => (
          <div
            key={field.label}
            className={field.label === 'Suspension Reason' ? 'col-span-2' : ''}
          >
            <p className='text-sm font-semibold text-gray-600'>{field.label}</p>
            <p
              className={`text-sm ${field.colorClass || 'text-gray-800'} break-all`}
            >
              {renderFieldValue(field)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserInfo;
