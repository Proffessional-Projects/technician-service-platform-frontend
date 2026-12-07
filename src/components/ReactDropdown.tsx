/* eslint-disable max-lines */
import React, { useEffect, useMemo, useState } from 'react';
import { FlagIcon, FlagIconCode } from 'react-flag-kit';
import { FieldErrors } from 'react-hook-form';
import { GoChevronDown } from 'react-icons/go';
import { GroupBase, OptionProps, SingleValueProps } from 'react-select';
import Creatable from 'react-select/creatable';
import { AsyncPaginate, useComponents } from 'react-select-async-paginate';

import { IDropdownOption } from '@/@types';
import { cn } from '@/lib/utils';
import { ErrorMessage as HookFormErrorMessage } from '@hookform/error-message';

import { getCustomStyles } from './customStyle';
import { Typography } from './Typography';

interface ReactDropdownProps {
  title?: string;
  defaultValue?: string | IDropdownOption;
  options?: IDropdownOption[] | string[];
  placeholder?: string | React.ReactNode;
  placeholderIcon?: React.ReactNode;
  isSearchable?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;
  isRequired?: boolean;
  creatable?: boolean;
  name: string;
  className?: string;
  titleClassName?: string;
  dropdownIndicatorClassName?: string;
  onChange?: (value: IDropdownOption | string) => void;
  errors?: FieldErrors;
  isAuthField?: boolean;
  borderRadius?: string;
  isDirty?: boolean;
}

const CustomDropdownIndicator: React.FC<{ className?: string }> = ({
  className,
}) => {
  return (
    <div className={cn('px-2 text-primary', className)}>
      <GoChevronDown size={20} />
    </div>
  );
};

const ReactDropdown: React.FC<ReactDropdownProps> = ({
  title,
  defaultValue,
  options = [],
  placeholder,
  placeholderIcon,
  isSearchable = false,
  isDisabled = false,
  isLoading = false,
  creatable = false,
  name,
  className,
  titleClassName,
  dropdownIndicatorClassName,
  onChange,
  errors,
  isAuthField,
  isRequired,
  borderRadius,
  isDirty = true,
}) => {
  const normalizedOptions = useMemo(() => {
    return options.map((opt) =>
      typeof opt === 'string' ? { label: opt, value: opt } : opt,
    );
  }, [options]);

  const initializeSelectedValue = () => {
    if (!defaultValue) return null;
    if (typeof defaultValue === 'string') {
      const option = normalizedOptions.find(
        (opt) => opt.value === defaultValue,
      );
      return option || { label: defaultValue, value: defaultValue };
    }
    return defaultValue;
  };
  const [isFocused, setIsFocused] = useState(false);
  const [selectedValue, setSelectedValue] = useState<IDropdownOption | null>(
    initializeSelectedValue,
  );
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (defaultValue && !isDirty) {
      const value = initializeSelectedValue();
      setSelectedValue((prev) => (prev?.value !== value?.value ? value : prev));
    }
  }, [defaultValue, isDirty]);

  const handleChange = (newValue: IDropdownOption | null) => {
    setSelectedValue(newValue);
    if (onChange) onChange(newValue ? newValue.value : '');
  };
  const loadOptions = (search: string) => {
    const filteredOptions = normalizedOptions.filter((option) =>
      option.label.toLowerCase().includes(search.toLowerCase()),
    );
    return { options: filteredOptions };
  };

  const components = useComponents({
    Option: ({
      data,
      innerProps,
      children,
    }: OptionProps<IDropdownOption, false, GroupBase<IDropdownOption>>) => (
      <div
        {...innerProps}
        className='flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-100'
      >
        {data.code && <FlagIcon code={data.code as FlagIconCode} size={20} />}
        {children}
      </div>
    ),
    SingleValue: ({
      data,
    }: SingleValueProps<
      IDropdownOption,
      false,
      GroupBase<IDropdownOption>
    >) => {
      const valueClasses = cn('flex items-center gap-2 text-md', {
        '-mt-4': !isSmallScreen,
      });
      return (
        <div className={valueClasses}>
          {data.code && <FlagIcon code={data.code as FlagIconCode} size={20} />}
          {data.label}
        </div>
      );
    },
    DropdownIndicator: () => (
      <CustomDropdownIndicator className={dropdownIndicatorClassName} />
    ),
  });

  const commonProps = {
    styles: getCustomStyles({ borderRadius }),
    placeholder: (
      <div className='flex items-center gap-2'>
        {placeholderIcon && <span>{placeholderIcon}</span>}
        {placeholder}
      </div>
    ),
    isSearchable,
    isDisabled,
    isLoading,
    components,
    onChange: handleChange,
    value: selectedValue,
    onFocus: () => setIsFocused(true),
    onBlur: () => setIsFocused(false),
    isRequired,
  };
  console.log(defaultValue, 'defaultValue');

  return (
    <div
      className={cn(
        'flex flex-col',
        isAuthField ? 'relative w-full' : 'my-2',
        className,
      )}
    >
      {title && (
        <Typography
          variant='sm'
          className={cn(
            'block text-black px-1 text-sm',
            isAuthField
              ? 'absolute text-xs left-3 z-10 -top-2 bg-white px-1 text-millionGrey'
              : 'mb-2',
            isFocused ? 'text-primary' : '',
            titleClassName,
          )}
        >
          {title}
          {isRequired && <span className='text-destructive text-sm'>*</span>}
        </Typography>
      )}
      {creatable ? (
        <Creatable
          options={normalizedOptions}
          {...commonProps}
          key={JSON.stringify(selectedValue)}
        />
      ) : (
        <AsyncPaginate
          loadOptions={loadOptions}
          additional={{ page: 1 }}
          {...commonProps}
          key={JSON.stringify(selectedValue)}
        />
      )}
      {errors?.[name] && (
        <div className='h-5'>
          <HookFormErrorMessage
            errors={errors}
            name={String(name)}
            render={({ message }) => (
              <p className='text-destructive text-xs'>{message}</p>
            )}
          />
        </div>
      )}
    </div>
  );
};

export default ReactDropdown;
