/* eslint-disable max-lines */
import { EnumToArray } from '@/utils/common';

export enum NOTIFICATION_TABS {
  TAB_ALL = 'all',
  TAB_UNREAD = 'unread',
}

export const NotificationTabsList = EnumToArray(NOTIFICATION_TABS);

export enum NOTIFICATION_ACTIONS {
  SUMMARY = 'View Summary',
  STATUS = 'View Job Status',
  TRACK_ORDER = 'Track Order',
  DETAILS = 'View Details',
  PAYMENT = 'View Invoice',
}

export enum ACTION_ENUM {
  SUMMARY = 'SUMMARY',
  STATUS = 'STATUS',
  TRACK_ORDER = 'TRACK_ORDER',
  DETAILS = 'DETAILS',
}

export enum TASK_STATUS {
  ASSIGNED = 'Assigned',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
}
