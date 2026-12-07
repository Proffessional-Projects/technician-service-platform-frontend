import toast from 'react-hot-toast';

import { IAllNotificationResponse } from '@/@types/notification';
import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';

export const GetNotifications = async (
  page: number,
  limit: number,
  type: string,
): Promise<IAllNotificationResponse | null> => {
  const queryParams = new URLSearchParams({
    ...(page ? { page: page?.toString() } : {}),
    limit: limit.toString(),
    sortOrder: 'desc',
    ...(type && { type }),
  });

  const response = await API.Get<IAllNotificationResponse>(
    `${REST_SUB_URL.NOTIFICATION_ALL}?${queryParams.toString()}`,
  );

  if (response.status && response.data) {
    return response.data;
  }

  toast.error(response.message);
  return null;
};

export const MarkAllNotificationsAsRead = async (
  id?: string,
): Promise<boolean> => {
  const response = await API.Patch<unknown, { success: boolean }>(
    `${REST_SUB_URL.NOTIFICATION_MARK_ALL_READ}`,
    { ...(id ? { id } : {}) },
  );
  if (response.status && response.data) {
    return true;
  }
  toast.error(response.message);
  return false;
};
