import React from 'react';

import { RevenueIcon } from '@/assets/svgs';
import { Typography } from '@/components/Typography';
import { strings } from '@/locales';
import { formatPrice } from '@/utils/helpers';

interface RevenueSummaryProps {
  title: string;
  revenue: number;
  period: string;
  percentageChange: number;
  completedJobs: number;
}

const RevenueSummary: React.FC<RevenueSummaryProps> = ({
  title,
  revenue,
  period,
  percentageChange,
  completedJobs,
}) => {
  const staticText = strings.dashboard;
  return (
    <div className='flex flex-col bg-white p-3 md:p-6 rounded-xl shadow-sm w-auto flex-1'>
      <div className='flex flex-col items-start space-x-2'>
        <span className='bg-pearl p-6 rounded-ful'>
          <RevenueIcon />
        </span>
      </div>
      <Typography variant='sm' className='text-SteelGray'>
        {title}
      </Typography>
      <div className='text-3xl font-bold mt-2 text-primary'>
        {formatPrice(revenue, 'FIXED')}
      </div>
      <Typography variant='p'>{period}</Typography>
      <div className='flex flex-col mt-8 self-start'>
        <Typography
          variant='sm'
          className={`${
            percentageChange >= 0 ? 'text-deereGreen' : 'text-tomatoRed'
          }`}
        >
          {percentageChange >= 0
            ? `+${percentageChange}%`
            : `${percentageChange}%`}{' '}
          {staticText.fromLastMonth}
        </Typography>

        <Typography variant='sm' className='text-SteelGray'>
          {staticText.revenueFrom} {completedJobs} {staticText.completedJobs}
        </Typography>
      </div>
    </div>
  );
};

export default RevenueSummary;
