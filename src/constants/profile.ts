// import { IEditUser } from '@/@types/auth';
import { IUser } from '@/@types/auth';
import { strings } from '@/locales';

const staticText = strings.editPersonalInfo;

export const getProfileFormFields = (data: IUser | null | undefined) => [
  {
    field: 'fullName',
    label: staticText.userName,
    placeholder: staticText.usernamePlaceholder,
    defaultValue: data?.profile?.fullName,
  },
  {
    field: 'phoneNumber',
    label: staticText.phoneLabel,
    placeholder: staticText.phonePlaceholder,
    defaultValue: data?.phoneNumber,
  },
];

export const LANGUAGE_OPTIONS = [{ value: 'en', label: 'English', code: 'US' }];
