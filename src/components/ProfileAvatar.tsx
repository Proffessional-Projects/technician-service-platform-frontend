import React from 'react';

import { IAttachment } from '@/@types';
import { cn } from '@/lib/utils';
import {
  generateHexCode,
  generateInitials,
  getTextColor,
} from '@/utils/common';

import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Skeleton } from './ui/skeleton';

interface Props {
  name: string;
  src?: string | IAttachment;
  className?: string;
  isLoading?: boolean;
  avatarClassName?: string;
}

const ProfileAvatar: React.FC<Props> = ({
  name,
  src,
  className,
  isLoading,
  avatarClassName,
}) => {
  return isLoading ? (
    <Skeleton className='h-[34px] w-[34px] rounded-full' />
  ) : (
    <Avatar className={cn('h-[34px] w-[34px] rounded-none', className)}>
      <AvatarImage src={src as string} className={avatarClassName} />
      <AvatarFallback
        style={{
          backgroundColor: generateHexCode(name),
          color: getTextColor(generateHexCode(name)),
        }}
        className={avatarClassName}
      >
        {generateInitials(name)?.[0]}
      </AvatarFallback>
    </Avatar>
  );
};

export default ProfileAvatar;
