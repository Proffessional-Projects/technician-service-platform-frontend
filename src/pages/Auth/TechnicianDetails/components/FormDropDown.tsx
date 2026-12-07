import React from 'react';
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
  RegisterOptions,
} from 'react-hook-form';

type Option = {
  value: string;
  label: string;
};

interface FormDropdownProps<T extends FieldValues> {
  title: string;
  name: Path<T>;
  options: Option[];
  control: Control<T>;
  rules?: Omit<
    RegisterOptions<T, Path<T>>,
    'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
  >;
  errors?: FieldErrors<T>;
  onChange?: (value: string) => void;
}

const FormDropdown = <T extends FieldValues>({
  title,
  name,
  options,
  control,
  rules,
  errors,
  onChange,
}: FormDropdownProps<T>): React.ReactElement => {
  return (
    <div className='w-full'>
      <label
        htmlFor={name.toString()}
        className='block text-sm font-medium text-gray-700 mb-1'
      >
        {title}
      </label>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <div className='relative'>
            <select
              id={name.toString()}
              className='block w-full rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm'
              value={field.value}
              onChange={(e) => {
                field.onChange(e.target.value);
                if (onChange) {
                  onChange(e.target.value);
                }
              }}
            >
              <option value=''>Select {title}</option>
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )}
      />
      {errors && errors[name] && (
        <p className='mt-1 text-sm text-destructive'>
          {errors[name]?.message?.toString()}
        </p>
      )}
    </div>
  );
};

export default FormDropdown;
