import { IUser } from './auth';

export interface INotificationResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  body: string;
  link: string;
  action: string;
  type: string;
  read: boolean;
  notifyUserId: string;
  notifyUser?: IUser;
}

export interface IMeta {
  page: number;
  limit: number;
  currentPage: number;
  totalPages: number;
  unreadCount: number;
}

export interface IAllNotificationResponse extends IMeta {
  data: INotificationResponse[];
}
