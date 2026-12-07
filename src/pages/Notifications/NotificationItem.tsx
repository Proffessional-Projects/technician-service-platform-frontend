import React, { useState } from 'react';
import { BellOff } from 'lucide-react';

import { INotificationResponse } from '@/@types/notification';
import otherIcon from '@/assets/images/anyStatusIcon.png';
import assignedIcon from '@/assets/images/statusAssigned icon.png';
import CircularLoader from '@/components/ClipLoader';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { ACTION_ENUM, NOTIFICATION_ACTIONS } from '@/constants/notification';
import { cn } from '@/lib/utils';
import { formatToTitleCase } from '@/utils/common';
import { formatTimestamp } from '@/utils/dateTime';

interface NotificationItemProps {
  notification: INotificationResponse;
  handleMarkAsRead: () => Promise<void>;
  onClose?: () => void;
  isFirst: boolean;
  isUnreadTab: boolean;
  btnLoadTitle: string;
  btnTitle: string;
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  handleMarkAsRead,
  isFirst,
  isUnreadTab,
  btnLoadTitle,
  btnTitle,
}) => {
  const { title, body, link, action, read, createdAt } = notification;
  const [isMarkingAsRead, setIsMarkingAsRead] = useState(false);

  const handleNavigate = (link: string) => {
    const currentHost = window.location.origin;
    const fullUrl = link.replace('{BASE_URL}', currentHost);
    window.open(
      fullUrl,
      fullUrl.startsWith(window.location.origin) ? '_self' : '_blank',
    );
  };

  const onMarkAsRead = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMarkingAsRead) return;

    setIsMarkingAsRead(true);
    try {
      await handleMarkAsRead();
    } finally {
      setIsMarkingAsRead(false);
    }
  };

  const renderMarkAsReadButton = () => {
    if (read || !isUnreadTab) {
      return null;
    }

    return (
      <Button
        onClick={onMarkAsRead}
        disabled={isMarkingAsRead}
        className='flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg px-3 py-1'
      >
        {isMarkingAsRead ? <CircularLoader /> : <BellOff size={14} />}
        <span className='text-xs'>
          {isMarkingAsRead ? btnLoadTitle : btnTitle}
        </span>
      </Button>
    );
  };

  return (
    <div
      className={cn('flex px-4 py-3 max-h-12vh cursor-pointer', {
        'border-t border-lightGrey': !isFirst,
        'bg-blue-50': !read,
      })}
    >
      <div className='mr-3 flex-shrink-0'>
        <img
          src={ACTION_ENUM.TRACK_ORDER === action ? assignedIcon : otherIcon}
          alt={'taskStatus'}
          className='h-8 w-8'
        />
      </div>
      <div className='flex flex-col flex-grow'>
        <Typography variant='p' className='font-semibold leading-0'>
          {title}
        </Typography>
        <Typography variant='sm' className='text-SteelGray leading-0'>
          {body}
        </Typography>
        <Typography variant='sm' className='text-SteelGray mt-2'>
          {formatTimestamp(createdAt)}
        </Typography>
        <div className='block sm:hidden mt-3'>
          <Button className='h-8 md:h-10 rounded-xl w-full text-xs md:text-sm py-0'>
            {formatToTitleCase(action)}
          </Button>
        </div>
      </div>
      <div className='flex items-end gap-2'>
        {renderMarkAsReadButton()}
        <Button
          onClick={() => handleNavigate(link)}
          className='rounded-xl hidden sm:block w-32 text-xs mt-4 self-end'
        >
          {NOTIFICATION_ACTIONS[action as keyof typeof NOTIFICATION_ACTIONS]}
        </Button>
      </div>
    </div>
  );
};

export default NotificationItem;
