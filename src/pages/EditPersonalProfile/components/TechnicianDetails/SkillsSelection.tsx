import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';

import { IEditUser } from '@/@types/auth';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { SKILL_SET } from '@/constants';
import { strings } from '@/locales';

interface SkillsSelectionProps {
  form: UseFormReturn<IEditUser>;
}

const SkillsSelection: React.FC<SkillsSelectionProps> = ({ form }) => {
  const {
    control,
    formState: { errors },
  } = form;
  return (
    <div className='space-y-4'>
      <label className='block text-black text-sm font-medium'>
        {strings.technicianDetails.skillSet}
      </label>
      <div className='grid grid-cols-2 md:grid-cols-3 gap-2'>
        {Object.values(SKILL_SET).map((skill) => (
          <Controller
            key={skill}
            name='technician.skillSet'
            control={control}
            render={({ field }) => {
              const isChecked = field.value?.includes(skill) || false;
              return (
                <div className='flex items-center'>
                  <input
                    type='checkbox'
                    id={`skill-${skill}`}
                    className='mr-2'
                    checked={isChecked}
                    onChange={(e) => {
                      const currentSkills = field.value || [];
                      if (e.target.checked) {
                        field.onChange([...currentSkills, skill]);
                      } else {
                        field.onChange(
                          currentSkills.filter((s) => s !== skill),
                        );
                      }
                    }}
                  />
                  <label htmlFor={`skill-${skill}`} className='text-sm'>
                    {skill}
                  </label>
                </div>
              );
            }}
          />
        ))}
      </div>
      {errors.technician?.skillSet && (
        <p className='text-red-600 text-xs mt-1'>
          {errors.technician.skillSet.message as string}
        </p>
      )}
      <FormField
        control={control}
        name='technician.hourlyRate'
        render={({ field }) => (
          <FormItem>
            <FormLabel className='text-black text-sm font-medium'>
              Hourly Rate
            </FormLabel>
            <FormControl>
              <Input
                type='number'
                placeholder='Hourly Rate ($)'
                {...field}
                value={(field.value || 0).toString()}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

export default SkillsSelection;
