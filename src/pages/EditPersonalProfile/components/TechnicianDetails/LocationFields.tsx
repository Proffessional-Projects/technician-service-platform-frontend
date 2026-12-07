import React, { useMemo } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { City, Country, State } from 'country-state-city';

import { IEditUser } from '@/@types/auth';
import FormDropdown from '@/pages/Auth/TechnicianDetails/components/FormDropDown';

interface LocationFieldsProps {
  form: UseFormReturn<IEditUser>;
}

const LocationFields: React.FC<LocationFieldsProps> = ({ form }) => {
  const { watch } = form;
  // Get all countries
  const countries = useMemo(() => {
    return Country.getAllCountries().map((country) => ({
      value: country.isoCode,
      label: country.name,
    }));
  }, []);

  // Get states based on selected country
  const states = useMemo(() => {
    const countryCode = watch('technician.country');
    if (!countryCode) return [];

    return State.getStatesOfCountry(countryCode).map((state) => ({
      value: state.isoCode,
      label: state.name,
    }));
  }, [form.watch('technician.country')]);

  // Get cities based on selected state and country
  const cities = useMemo(() => {
    const countryCode = form.watch('technician.country');
    const stateCode = form.watch('technician.state');
    if (!countryCode || !stateCode) return [];

    return City.getCitiesOfState(countryCode, stateCode).map((city) => ({
      value: city.name,
      label: city.name,
    }));
  }, [form.watch('technician.country'), form.watch('technician.state')]);

  // Reset dependent fields when parent field changes
  const handleCountryChange = (value: string) => {
    form.setValue('technician.country', value);
    form.setValue('technician.state', '');
    form.setValue('technician.city', '');
  };

  const handleStateChange = (value: string) => {
    form.setValue('technician.state', value);
    form.setValue('technician.city', '');
  };

  return (
    <div className='space-y-4'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        <FormDropdown
          title='Country'
          name={'technician.country'}
          options={countries}
          control={form.control}
          rules={{ required: 'Country is required' }}
          errors={form.formState.errors}
          onChange={handleCountryChange}
        />

        <FormDropdown
          title='State/Province'
          name={'technician.state'}
          options={states}
          control={form.control}
          rules={{ required: 'State is required' }}
          errors={form.formState.errors}
          onChange={handleStateChange}
        />

        <FormDropdown
          title='City'
          name={'technician.city'}
          options={cities}
          control={form.control}
          rules={{ required: 'City is required' }}
          errors={form.formState.errors}
        />
      </div>
    </div>
  );
};

export default LocationFields;
