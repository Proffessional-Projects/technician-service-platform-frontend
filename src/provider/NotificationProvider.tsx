/* eslint-disable max-lines */
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import toast from 'react-hot-toast';

import {
  IAllNotificationResponse,
  INotificationResponse,
} from '@/@types/notification';
import { socket } from '@/config/socketConfig';
import { CHAT_SOCKET_EVENTS } from '@/constants/chat';
import { NOTIFICATION_TABS } from '@/constants/notification';
import {
  GetNotifications,
  MarkAllNotificationsAsRead,
} from '@/services/notification';
import {
  InfiniteData,
  useInfiniteQuery,
  useQueryClient,
} from '@tanstack/react-query';

import { useAuth } from './AuthProvider';

interface NotificationContextType {
  notifications: INotificationResponse[];
  unreadCount: number;
  addNotification: (notification: INotificationResponse) => void;
  markAllAsRead: () => Promise<void>;
  fetchNextPage: () => void;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  activeTab: NOTIFICATION_TABS;
  handleTabChange: (tab: NOTIFICATION_TABS) => void;
  markAsRead: (id: string) => Promise<void>;
  isLoading: boolean;
  isMarkingAllAsRead: boolean;
}

// Define the type for the query data structure
type NotificationQueryData = InfiniteData<IAllNotificationResponse | null>;

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined,
);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { auth } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<NOTIFICATION_TABS>(
    NOTIFICATION_TABS.TAB_ALL,
  );
  const [unreadCount, setUnreadCount] = useState(0);
  const [isMarkingAllAsRead, setIsMarkingAllAsRead] = useState(false);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['notifications', activeTab],
    queryFn: async ({ pageParam = 1 }) => {
      const type =
        activeTab === NOTIFICATION_TABS.TAB_ALL
          ? ''
          : NOTIFICATION_TABS.TAB_UNREAD;
      const response = await GetNotifications(pageParam, 10, type);
      if (response) {
        setUnreadCount(response.unreadCount);
      }
      return response;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage: IAllNotificationResponse | null) => {
      if (!lastPage) return undefined;
      return lastPage.currentPage < lastPage.totalPages
        ? lastPage.currentPage + 1
        : undefined;
    },
    enabled: !!auth?.user?.id,
  });

  // Calculate total notifications
  const notifications = data?.pages.flatMap((page) => page?.data || []) || [];

  // Handle tab change
  const handleTabChange = async (tab: NOTIFICATION_TABS) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    // Reset and refetch when tab changes
    await queryClient.resetQueries({ queryKey: ['notifications', tab] });
    refetch();
  };

  // Listen for new notifications from the socket
  useEffect(() => {
    if (!socket) return;

    socket.on(
      CHAT_SOCKET_EVENTS.NEW_NOTIFICATION,
      (notification: INotificationResponse) => {
        addNotification(notification);
      },
    );

    return () => {
      socket.off(CHAT_SOCKET_EVENTS.NEW_NOTIFICATION);
    };
  }, [socket]);

  const addNotification = (notification: INotificationResponse) => {
    queryClient.setQueryData<NotificationQueryData>(
      ['notifications', activeTab],
      (oldData) => {
        if (!oldData?.pages?.length) return oldData;

        const newPages = [...oldData.pages];
        const firstPage = { ...newPages[0] };

        if (firstPage?.data) {
          firstPage.data = [notification, ...firstPage.data];
          newPages[0] = firstPage as IAllNotificationResponse;
        }

        return {
          ...oldData,
          pages: newPages,
        };
      },
    );
    setUnreadCount((prev) => prev + 1);
    toast.success('New notification received!');
  };

  const markAsRead = async (id: string) => {
    try {
      const success = await MarkAllNotificationsAsRead(id);
      if (success) {
        setUnreadCount((prev) => Math.max(0, prev - 1));
        // Update the cache for both tabs
        [NOTIFICATION_TABS.TAB_ALL, NOTIFICATION_TABS.TAB_UNREAD].forEach(
          (tab) => {
            queryClient.setQueryData<NotificationQueryData>(
              ['notifications', tab],
              (oldData) => {
                if (!oldData?.pages?.length) return oldData;

                return {
                  ...oldData,
                  pages: oldData.pages.map((page) => {
                    if (!page) return page;
                    return {
                      ...page,
                      data: page.data.map((n: INotificationResponse) =>
                        n.id === id ? { ...n, read: true } : n,
                      ),
                    };
                  }),
                };
              },
            );
          },
        );

        // If we're on the unread tab, refetch to remove the read notification
        if (activeTab === NOTIFICATION_TABS.TAB_UNREAD) {
          refetch();
        }
      }
    } catch (error) {
      toast.error('Failed to mark notification as read');
    }
  };

  const markAllAsRead = async () => {
    if (isMarkingAllAsRead) return;

    setIsMarkingAllAsRead(true);
    try {
      const success = await MarkAllNotificationsAsRead();
      if (success) {
        setUnreadCount(0);
        // Update the cache for both tabs
        [NOTIFICATION_TABS.TAB_ALL, NOTIFICATION_TABS.TAB_UNREAD].forEach(
          (tab) => {
            queryClient.setQueryData<NotificationQueryData>(
              ['notifications', tab],
              (oldData) => {
                if (!oldData?.pages?.length) return oldData;

                return {
                  ...oldData,
                  pages: oldData.pages.map((page) => {
                    if (!page) return page;
                    return {
                      ...page,
                      data: page.data.map((n: INotificationResponse) => ({
                        ...n,
                        read: true,
                      })),
                    };
                  }),
                };
              },
            );
          },
        );
        toast.success('All notifications marked as read!');

        // If we're on the unread tab, refetch to get the updated list
        if (activeTab === NOTIFICATION_TABS.TAB_UNREAD) {
          refetch();
        }
      }
    } catch (error) {
      toast.error('Failed to mark all notifications as read');
    } finally {
      setIsMarkingAllAsRead(false);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAllAsRead,
        fetchNextPage,
        hasNextPage: !!hasNextPage,
        isFetchingNextPage,
        activeTab,
        handleTabChange,
        markAsRead,
        isLoading,
        isMarkingAllAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      'useNotification must be used within a NotificationProvider',
    );
  }
  return context;
};
