import toast from 'react-hot-toast';

import { IPaginationResponse } from '@/@types';
import {
  IChat,
  ICreateChatPayload,
  ICreateChatResponse,
  IMessage,
  IReadMessage,
  IUniqueChat,
} from '@/@types/chat';
import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';
import { strings } from '@/locales';

export const getChatList = async (): Promise<IChat[] | null> => {
  const response = await API.Get<IChat[]>(`${REST_SUB_URL.ALL_CHAT}`);

  if (response.status && response.data) {
    return response.data;
  }

  toast.error(response.message);
  return null;
};

export const sendMessage = async (
  payload: FormData,
): Promise<IMessage | null> => {
  const response = await API.Post<FormData, IMessage>(
    REST_SUB_URL.SEND_MESSAGE,
    payload,
    true,
  );

  if (response.status && response?.data) {
    return response?.data;
  }

  if (response.message !== strings.chatScreen.conversationExist) {
    toast.error(response.message);
  }

  return null;
};

export const createChat = async (
  payload: ICreateChatPayload,
): Promise<ICreateChatResponse | boolean> => {
  const response = await API.Post<ICreateChatPayload, ICreateChatResponse>(
    REST_SUB_URL.CREATE_CHAT,
    payload,
  );
  if (response.status && response?.data) {
    return response?.data;
  }
  response.message === strings.chatScreen.conversationExist
    ? null
    : toast.error(response.message);
  return false;
};

export const getChatById = async (
  chatId: string,
): Promise<IPaginationResponse<IMessage> | boolean> => {
  const response = await API.Get<IPaginationResponse<IMessage>>(
    `${REST_SUB_URL.MESSAGE_BY_ID.replace('{chatId}', chatId)}`,
  );

  if (response.status && response?.data) {
    return response?.data;
  }
  toast.error(response.message);
  return false;
};

export const readChatMessages = async (
  chatId: string,
): Promise<IReadMessage | null> => {
  const response = await API.Patch<IReadMessage, null>(
    `${REST_SUB_URL.MARK_READ.replace('{chatId}', chatId)}`,
  );
  if (response.status) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getChat = async (chatId: string): Promise<IUniqueChat | null> => {
  if (!chatId) return null;
  const response = await API.Get<IUniqueChat>(
    `${REST_SUB_URL.CHAT_BY_ID.replace('{id}', chatId)}`,
  );
  if (response.status) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};
