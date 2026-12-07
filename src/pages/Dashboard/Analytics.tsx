import React from 'react';

import { Skeleton } from '@/components/ui/skeleton';

import { Typography } from '../../components/Typography';

interface Status {
  label: string;
  count: number;
  color: string;
}

interface AnalyticsProps {
  totalJobs: number;
  statuses: Status[];
  icon: React.ReactNode | string;
  totalLabel: string;
  isLoading: boolean;
}

const Analytics: React.FC<AnalyticsProps> = ({
  totalJobs,
  statuses,
  icon,
  totalLabel,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className='flex flex-col gap-4 bg-white p-3 md:p-6 rounded-xl shadow-sm w-auto flex-1'>
        <Skeleton className='h-12 w-12 rounded-full' />
        <Skeleton className='h-4 w-12 mb-4' />
        <Skeleton className='h-4 w-24' />
        <Skeleton className='h-6 w-48' />
        <Skeleton className='h-4 w-24' />
      </div>
    );
  }

  return (
    <div className='flex flex-col bg-white p-3 md:p-6 rounded-xl shadow-sm w-auto flex-1'>
      <div className='flex flex-col items-start space-x-2'>
        <div className='bg-pearl p-6 rounded-full'>
          {typeof icon === 'string' ? (
            <img src={icon} alt='icon' />
          ) : (
            <span>{icon}</span>
          )}
        </div>
        <Typography variant='sm' className='text-SteelGray'>
          {totalLabel}
        </Typography>
      </div>
      <div className='text-3xl font-bold mt-2'>{totalJobs}</div>
      <div className='mt-4 space-y-2'>
        {statuses
          .sort((a, b) => a.label.localeCompare(b.label))
          .map(({ label, count, color }) => (
            <div key={label} className='flex justify-between items-center'>
              <div className='flex items-center space-x-2'>
                <span className={`w-3 h-3 rounded-full bg-${color}`}></span>
                <Typography className='text-gray-700'>{label}</Typography>
              </div>
              <Typography className='text-gray-700'>({count})</Typography>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Analytics;
