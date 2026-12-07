import React from 'react';

import { useTimeUpdate } from '@/hooks/useTimeUpdate';
import { cn } from '@/lib/utils';

import { Skeleton } from './ui/skeleton';
import ProfileAvatar from './ProfileAvatar';
import { Typography } from './Typography';

interface Props {
  name: string;
  profilePicture?: string;
  attribute?: string;
  className?: string;
  avatarClassName?: string;
  nameClassName?: string;
  attributeClassName?: string;
  isLoading?: boolean;
  description?: string;
  descriptionClass?: string;
  messageSendTime?: string;
  bookingId?: string;
}

const ProfileBadge: React.FC<Props> = ({
  name,
  className,
  nameClassName,
  isLoading = false,
  profilePicture,
  avatarClassName,
  description,
  descriptionClass,
  messageSendTime,
  bookingId,
}) => {
  const formattedTime = useTimeUpdate(messageSendTime);

  return (
    <div className={cn('flex items-center gap-2 w-full', className)}>
      <ProfileAvatar
        name={name}
        src={profilePicture}
        className={avatarClassName}
        isLoading={isLoading}
      />
      <div className='flex-1 min-w-0'>
        {isLoading ? (
          <Skeleton className='w-28 h-4 bg-black/10' />
        ) : (
          <div className='flex flex-col'>
            <div className='flex items-center justify-between w-full min-w-0'>
              <Typography
                variant='md'
                className={cn(
                  'font-bold text-white truncate w-full',
                  nameClassName,
                )}
              >
                {name}
              </Typography>

              {messageSendTime ? (
                <Typography variant='sm' className='whitespace-nowrap pl-2'>
                  {formattedTime}
                </Typography>
              ) : null}
            </div>

            <Typography variant='md' className='text-xs'>
              {bookingId}
            </Typography>

            {description ? (
              <Typography
                variant='sm'
                className={cn(
                  'font-extralight text-SteelGray truncate w-full',
                  descriptionClass,
                )}
              >
                {description}
              </Typography>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileBadge;
