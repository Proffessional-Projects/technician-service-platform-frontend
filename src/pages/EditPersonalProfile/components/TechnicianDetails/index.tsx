import React from 'react';
import { UseFormReturn } from 'react-hook-form';

import { IEditUser } from '@/@types/auth';
import { Form } from '@/components/ui/form';

import CertificationsSection from './CertificationsSection';
import ExperienceSection from './ExperienceSection';
import LocationFields from './LocationFields';
import SkillsSelection from './SkillsSelection';

interface TechnicianDetailsProps {
  form: UseFormReturn<IEditUser>;
}

const TechnicianDetails: React.FC<TechnicianDetailsProps> = ({ form }) => {
  const {
    formState: { errors },
    control,
    setValue,
  } = form;

  return (
    <div className='space-y-6'>
      <Form {...form}>
        <LocationFields form={form} />
        <SkillsSelection form={form} />
        <CertificationsSection
          control={control}
          errors={errors}
          setValue={setValue}
        />
        <ExperienceSection
          control={control}
          errors={errors}
          setValue={setValue}
        />
      </Form>
    </div>
  );
};

export default TechnicianDetails;
