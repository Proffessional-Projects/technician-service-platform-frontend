import React from 'react';

import { strings } from '@/locales';

import { Button } from './ui/button';
import { Typography } from './Typography';

interface TimePickerModalProps {
  tempTime: { hours: string; minutes: string; period: string };
  setTempTime: React.Dispatch<
    React.SetStateAction<{ hours: string; minutes: string; period: string }>
  >;
  onConfirm: () => void;
  onClose: () => void;
}

const TimePickerModal: React.FC<TimePickerModalProps> = ({
  tempTime,
  setTempTime,
  onConfirm,
  onClose,
}) => {
  const staticText = strings.common;
  const hours = Array.from({ length: 12 }, (_, i) =>
    (i + 1).toString().padStart(2, '0'),
  );
  const minutes = Array.from({ length: 60 }, (_, i) =>
    i.toString().padStart(2, '0'),
  );
  const periods = ['AM', 'PM'];

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-xl shadow-lg p-6 w-[320px]'>
        <Typography className='text-lg font-bold'>
          {staticText.selectTime}
        </Typography>
        <div className='flex gap-4 justify-center my-2'>
          <div className='w-24'>
            <p className='text-sm text-SteelGray mb-2 text-center'>
              {staticText.hour}
            </p>
            <div className='h-48 overflow-y-scroll scrollbarHidden rounded-lg border'>
              {hours.map((hour) => (
                <div
                  key={hour}
                  className={`px-3 py-2 text-center cursor-pointer hover:bg-gray-100 transition-colors ${hour === tempTime.hours ? 'bg-primary/10 text-primary' : ''}`}
                  onClick={() => setTempTime({ ...tempTime, hours: hour })}
                >
                  {hour}
                </div>
              ))}
            </div>
          </div>

          <div className='w-24'>
            <p className='text-sm text-SteelGray mb-2 text-center'>
              {staticText.minute}
            </p>
            <div className='h-48 overflow-y-scroll scrollbarHidden rounded-lg border'>
              {minutes.map((minute) => (
                <div
                  key={minute}
                  className={`px-3 py-2 text-center cursor-pointer hover:bg-gray-100 transition-colors ${minute === tempTime.minutes ? 'bg-primary/10 text-primary' : ''}`}
                  onClick={() => setTempTime({ ...tempTime, minutes: minute })}
                >
                  {minute}
                </div>
              ))}
            </div>
          </div>

          <div className='w-20'>
            <p className='text-sm text-SteelGray mb-2 text-center'>
              {staticText.period}
            </p>
            <div className='rounded-lg border'>
              {periods.map((period) => (
                <div
                  key={period}
                  className={`px-3 py-2 text-center cursor-pointer hover:bg-gray-100 transition-colors ${period === tempTime.period ? 'bg-primary/10 text-primary' : ''}`}
                  onClick={() => setTempTime({ ...tempTime, period })}
                >
                  {period}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className='flex justify-end gap-2'>
          <Button variant='ghost' onClick={onClose}>
            {staticText.cancel}
          </Button>
          <Button onClick={onConfirm}>{staticText.ok}</Button>
        </div>
      </div>
    </div>
  );
};

export default TimePickerModal;
