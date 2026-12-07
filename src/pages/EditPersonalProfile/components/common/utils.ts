import { UseFormReset } from 'react-hook-form';
import { Country, State } from 'country-state-city';

import { IEditUser, IUser } from '@/@types/auth';
import PDFIcon from '@/assets/svgs/pdfIcon.svg';

export const updateFormState = (
  data: IUser,
  setCurrentProfile: (data: IUser) => void,
  reset: UseFormReset<IEditUser>,
) => {
  const countryCode =
    Country.getAllCountries().find(
      (country) => country.name === data.technician?.country,
    )?.isoCode || '';
  const stateCode =
    State.getStatesOfCountry(countryCode).find(
      (state) => state.name === data.technician?.state,
    )?.isoCode || '';

  if (data.technician) {
    const techDetail = {
      ...(data.technician || {}),
      country: countryCode,
      state: stateCode,
    };
    setCurrentProfile({ ...data, technician: techDetail });
  } else {
    setCurrentProfile(data);
  }

  reset({
    fullName: data.profile?.fullName || '',
    phoneNumber: data.phoneNumber || '',
    profileImage: data.profile?.profileImage || '',
    technician: {
      hourlyRate: data.technician?.hourlyRate || 0,
      skillSet: data.technician?.skillSet || [],
      certificatesDocs: data.technician?.certificatesDocs || [
        { name: '', url: '' },
      ],
      experienceDocs: data.technician?.experienceDocs || [
        { name: '', url: '' },
      ],
      country: countryCode,
      state: stateCode,
      city: data.technician?.city || '',
    },
  });
};

export const getSrcForUrl = (url: string) => {
  if (/\.(jpg|jpeg|png)$/i.test(url)) {
    return url;
  } else if (/\.(pdf)$/i.test(url)) {
    return PDFIcon;
  }
  return '';
};
