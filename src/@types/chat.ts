import { USER_ROLE } from '@/constants';

import { IUserProfile } from './auth';
import { IAPIResponse } from '.';

export interface IAttachment {
  id?: string;
  name: string;
  url: string;
}

export interface IParticipant {
  id?: string;
  fullName: string;
  profileImage: string;
  role: string;
}

export interface ILastMessage {
  content: string;
  createdAt: string;
  id: string;
  isRead: boolean;
  sender: IParticipant;
  attachments?: IAttachment;
}

export interface IChat {
  id: string;
  customerUserId: string;
  technicianUserId: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  participant: IParticipant;
  unreadCount?: number;
  lastMessage?: ILastMessage;
  messages?: ILastMessage[];
  bookingId?: string;
  booking?: { readableId: string };
}

export interface IActiveChat {
  participantChat: IChat;
}

export interface IChatResponse {
  data: IChat[];
  message: string;
  status: boolean;
}

export interface IUniqueChat {
  chat: IChat;
}
export interface IFile {
  id: string;
  name: string;
  url: string;
  size: number;
}

export enum messageType {
  USER_GENERATED = 'USER_GENERATED',
  SYSTEM_GENERATED = 'SYSTEM_GENERATED',
}
export interface ISenderTypes {
  id?: string;
  profile: IUserProfile;
  role: USER_ROLE;
}
export interface IMessage {
  id?: string;
  chatId: string;
  to: string;
  from: string;
  content: string;
  attachments: IAttachment[];
  messageType: messageType;
  isRead?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  sender?: ISenderTypes;
}

export interface ICreateChatPayload {
  user1: string;
  user2: string;
}

export interface ISendMessagePayload {
  chatId: string;
  to: string;
  from: string;
  conversationId: string;
  content: string;
  attachments: string[] | IAttachment[];
  createdAt: string;
  seen: boolean;
}

export interface ICreateChatResponse extends ICreateChatPayload {
  // This is conversation id
  _id: string;
  deleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface ICreateBulkChatResponse {
  createdConversations: ICreateChatResponse[];
  skippedConversations: ICreateChatResponse[];
}

export interface IMessageNotification {
  conversationId: string;
  message?: string;
}

export interface IReceivedMessage {
  conversationId: string;
  from: string;
  message: IAPIResponse<IMessage>;
}

export interface ISocketMessage {
  to: string;
  from: string;
  conversationId: string;
  docs: string[] | IAttachment[];
  message: string;
}

export interface IReadMessage {
  count: number;
}

export interface ISupportMessage {
  id: string;
  supportChatId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
  senderId: string;
  attachments?: Array<{
    name: string;
    url: string;
  }>;
  sender: SenderProfile;
}

export interface SenderProfile {
  profile: IParticipant;
}

export enum SupportStatus {
  OPEN = 'OPEN',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
}

export interface ISupportChatStatusUpdate {
  id: string;
  status: SupportStatus;
}

export interface ISupportChat {
  id: string;
  adminId: string;
  userId: string;
  userType: string;
  status: SupportStatus;
  subject: string;
  bookingId?: string;
  createdAt: string;
  updatedAt: string;
  messages: ISupportMessage[];
  lastMessage?: ISupportMessage;
  unreadCount: number;
  participant: {
    id?: string;
    fullName: string;
    profileImage: string;
    role: string;
  };
}
