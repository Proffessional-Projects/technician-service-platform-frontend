import React from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const ChatLoadingState = () => {
  return (
    <div className='h-full px-5 py-2 overflow-hidden'>
      {[...Array(10)].map((_, index) => (
        <div
          key={index}
          className={cn('flex gap-4', {
            'flex-row-reverse': index % 2 === 0,
          })}
        >
          <Skeleton className='size-9 rounded-full bg-slate-300' />
          <div
            className={cn('flex space-y-2 w-full', {
              'justify-end': index % 2 === 0,
            })}
          >
            <Skeleton className='h-16 w-72 bg-slate-300' />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatLoadingState;
