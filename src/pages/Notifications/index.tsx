import React, { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { BellRing } from 'lucide-react';

import CircularLoader from '@/components/ClipLoader';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import UnreadBadge from '@/components/UnreadBadge';
import {
  NOTIFICATION_TABS,
  NotificationTabsList,
} from '@/constants/notification';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useNotification } from '@/provider/NotificationProvider';

import NotificationItem from './NotificationItem';

const Notifications = () => {
  const staticText = strings.notifications;
  const {
    notifications,
    unreadCount,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    activeTab,
    handleTabChange,
    markAsRead,
    markAllAsRead,
    isLoading,
    isMarkingAllAsRead,
  } = useNotification();

  // Set up intersection observer for infinite scroll
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  // Fetch more notifications when the user scrolls to the bottom
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage]);

  const renderMarkAllButton = () => {
    if (activeTab !== NOTIFICATION_TABS.TAB_UNREAD || unreadCount === 0) {
      return null;
    }

    return (
      <Button
        onClick={markAllAsRead}
        disabled={isMarkingAllAsRead}
        className='flex items-center gap-2 text-white rounded-lg px-4 py-2 disabled:bg-blue-300'
      >
        {isMarkingAllAsRead ? <CircularLoader /> : <BellRing size={16} />}
        <span>
          {isMarkingAllAsRead
            ? staticText.markBtnLoadTitle
            : staticText.markBtnTitle}
        </span>
      </Button>
    );
  };

  const renderNotificationsList = () => {
    if (isLoading) {
      return (
        <div className='flex justify-center items-center py-8'>
          <CircularLoader />
        </div>
      );
    }

    if (notifications.length === 0) {
      const message =
        activeTab === NOTIFICATION_TABS.TAB_ALL
          ? staticText.noNotification
          : staticText.noUnReadNotification;

      return (
        <div className='flex justify-center items-center h-full'>
          <Typography className='text-sm text-mouseGrey'>{message}</Typography>
        </div>
      );
    }

    return (
      <div>
        {notifications.map((notification, index) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            handleMarkAsRead={async () => {
              await markAsRead(notification.id);
            }}
            isFirst={index === 0}
            isUnreadTab={activeTab === NOTIFICATION_TABS.TAB_UNREAD}
            btnTitle={staticText.notificationItem.markBtnTitle}
            btnLoadTitle={staticText.notificationItem.markBtnLoadTitle}
          />
        ))}
        <div ref={ref} className='h-10' />
        {isFetchingNextPage && (
          <div className='text-center py-4'>
            <CircularLoader />
            <Typography className='text-sm text-mouseGrey mt-2'>
              {staticText.loadingText}
            </Typography>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className='flex flex-col gap-2 h-full'>
      <div className='flex justify-between'>
        <Typography variant='heading'>{staticText.title}</Typography>
        {renderMarkAllButton()}
      </div>

      <div className='flex gap-2 justify-between items-center'>
        <div className='flex rounded-xl'>
          {NotificationTabsList.map((tab) => (
            <Button
              key={tab}
              className={cn(
                'text-xs w-auto border no-underline hover:no-underline border-lightGrey capitalize rounded-none text-black p-3 h-10 relative',
                {
                  'bg-salt hover:bg-salt': activeTab === tab,
                  'bg-snow hover:bg-snow': activeTab !== tab,
                },
                {
                  'rounded-l-xl': tab === NOTIFICATION_TABS.TAB_ALL,
                  'rounded-r-xl': tab === NOTIFICATION_TABS.TAB_UNREAD,
                },
              )}
              onClick={() => handleTabChange(tab as NOTIFICATION_TABS)}
            >
              {tab}
              {tab === NOTIFICATION_TABS.TAB_UNREAD && unreadCount > 0 && (
                <UnreadBadge count={unreadCount} />
              )}
            </Button>
          ))}
        </div>
      </div>

      <div className='overflow-y-scroll scrollbarHidden'>
        {renderNotificationsList()}
      </div>
    </div>
  );
};

export default Notifications;
