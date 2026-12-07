import React, { useState } from 'react';
import { FieldErrors } from 'react-hook-form';
import { HiClock } from 'react-icons/hi';

import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { ErrorMessage as HookFormErrorMessage } from '@hookform/error-message';

import TimePickerModal from './TimePickerModal';
import { Typography } from './Typography';

export interface TimePickerProps {
  value: Date | undefined;
  setValue: (value: Date | undefined) => void;
  containerClassName?: string;
  errors?: FieldErrors;
  name: string;
  timeFormat?: string;
  title?: string;
  labelClassName?: string;
  isRequired?: boolean;
}

export const TimePickerField: React.FC<TimePickerProps> = ({
  value,
  title,
  labelClassName,
  setValue,
  containerClassName,
  errors,
  name,
  isRequired,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const staticText = strings.common;
  const [tempTime, setTempTime] = useState(() => {
    if (!value) return { hours: '12', minutes: '00', period: 'AM' };
    const hours = value.getHours();
    const displayHours = hours % 12 || 12;
    return {
      hours: displayHours.toString().padStart(2, '0'),
      minutes: value.getMinutes().toString().padStart(2, '0'),
      period: hours >= 12 ? 'PM' : 'AM',
    };
  });

  const handleConfirm = () => {
    const hour = parseInt(tempTime.hours);
    const minute = parseInt(tempTime.minutes);
    const adjustedHour =
      // eslint-disable-next-line no-nested-ternary
      tempTime.period === 'PM'
        ? hour === 12
          ? 12
          : hour + 12
        : hour === 12
          ? 0
          : hour;
    const newDate = new Date();
    newDate.setHours(adjustedHour, minute, 0, 0);
    setValue(newDate);
    setIsModalOpen(false);
  };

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
      <div
        className={cn(
          'flex justify-start items-center px-4 py-2 gap-2 h-10 text-left font-normal text-xs rounded-md text-millionGrey hover:text-millionGrey hover:bg-transparent border-2 border-greyWhite w-full',
          containerClassName,
        )}
        onClick={() => setIsModalOpen(true)}
      >
        <HiClock className='w-4 h-4 text-gray-500' />
        <input
          type='text'
          value={
            value
              ? value.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true,
                })
              : staticText.select
          }
          readOnly
          className={cn('outline-none cursor-pointer w-full', {
            'text-black': !!value,
          })}
        />
      </div>

      {isModalOpen && (
        <TimePickerModal
          tempTime={tempTime}
          setTempTime={setTempTime}
          onConfirm={handleConfirm}
          onClose={() => setIsModalOpen(false)}
        />
      )}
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

export default TimePickerField;
