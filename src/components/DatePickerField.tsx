import * as React from 'react';
import { FieldErrors } from 'react-hook-form';
import { HiMiniCalendarDays } from 'react-icons/hi2';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { ErrorMessage as HookFormErrorMessage } from '@hookform/error-message';

import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Typography } from './Typography';

export interface DatePickerProps {
  value: Date | undefined;
  setValue: React.Dispatch<React.SetStateAction<Date | undefined>>;
  containerClassName?: string;
  errors?: FieldErrors;
  name: string;
  fromDate?: Date;
  toDate?: Date;
  disabled?: boolean;
  title?: string;
  labelClassName?: string;
  isRequired?: boolean;
}

export const DatePickerField: React.FC<DatePickerProps> = ({
  value,
  title,
  labelClassName,
  setValue,
  containerClassName,
  errors,
  name,
  fromDate = new Date(),
  toDate = new Date('2100-12-31'),
  disabled,
  isRequired,
}) => {
  const staticText = strings.common;
  const [open, setOpen] = React.useState(false);

  return (
    <div className='my-2'>
      {title && (
        <Typography
          className={cn('block text-black px-1 text-sm mb-2', labelClassName)}
        >
          {title}
          {isRequired ? (
            <span className='text-tomatoRed text-sm'>*</span>
          ) : null}
        </Typography>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant={'outline'}
            className={cn(
              'h-10 justify-start text-left font-normal text-xs rounded-md text-millionGrey hover:text-millionGrey hover:bg-transparent border-2 border-greyWhite w-full',
              containerClassName,
            )}
          >
            <HiMiniCalendarDays className='size-4 shrink-0' />
            {value ? (
              format(value, 'PPP')
            ) : (
              <Typography variant='sm' className='text-millionGrey'>
                {staticText.select}
              </Typography>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-auto p-2'>
          <Calendar
            mode='single'
            selected={value}
            onSelect={(date) => {
              if (date) {
                setValue(date);
                setOpen(false); // Close the popover after selection
              }
            }}
            fromDate={fromDate}
            toDate={toDate}
            disabled={disabled}
          />
        </PopoverContent>
      </Popover>
      {errors?.[name] && (
        <div className='h-5'>
          <HookFormErrorMessage
            errors={errors}
            name={name}
            render={({ message }) => (
              <p className='text-tomatoRed text-xs xl:text-xs'>{message}</p>
            )}
          />
        </div>
      )}
    </div>
  );
};

export default DatePickerField;
