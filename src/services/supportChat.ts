import toast from 'react-hot-toast';

import {
  IReadMessage,
  ISupportChat,
  ISupportChatStatusUpdate,
  ISupportMessage,
  SupportStatus,
} from '@/@types/chat';
import { API } from '@/api/ApiInstance';
// import { axiosInstance } from '@/config/axios';
import { REST_SUB_URL } from '@/constants/urls';

interface SendMessageParams {
  chatId: string;
  content: string;
  files?: File[];
}

interface CreateSupportChatParams {
  subject: string;
  initialMessage: string;
  bookingId?: string;
}

// Get all support chats
export const getSupportChats = async (): Promise<ISupportChat[] | null> => {
  const response = await API.Get<ISupportChat[]>(REST_SUB_URL.SUPPORT_CHAT_ALL);
  if (response.status && response.data) {
    return response.data;
  }
  return null;
};

// Get messages for a specific support chat
export const getSupportMessages = async (
  chatId: string,
): Promise<ISupportMessage[] | null> => {
  const response = await API.Get<ISupportMessage[]>(
    REST_SUB_URL.SUPPORT_CHAT_MESSAGES.replace('{chatId}', chatId),
  );
  if (response.status && response.data) {
    return response.data;
  }
  return null;
};

// Send a new message in a support chat
export const sendSupportMessage = async ({
  chatId,
  content,
  files,
}: SendMessageParams): Promise<ISupportMessage | null> => {
  const formData = new FormData();
  formData.append('chatId', chatId);
  formData.append('content', content);

  if (files?.length) {
    files.forEach((file) => {
      formData.append('files', file);
    });
  }

  const response = await API.Post<FormData, { data: ISupportMessage }>(
    REST_SUB_URL.SUPPORT_CHAT_SEND_MESSAGE,
    formData,
    true,
  );
  if (response.status && response.data?.data) {
    return response.data.data;
  }
  return null;
};

// Create a new support chat
export const createSupportChat = async (
  data: CreateSupportChatParams,
): Promise<ISupportChat | null> => {
  const response = await API.Post<
    CreateSupportChatParams,
    { data: ISupportChat }
  >(REST_SUB_URL.SUPPORT_CHAT_CREATE, data);
  if (response.status && response.data?.data) {
    return response.data.data;
  }
  return null;
};

// Mark a support chat as resolved
export const resolveSupportChat = async (
  chatId: string,
): Promise<ISupportChat | null> => {
  const response = await API.Put<
    { isResolved: boolean },
    { data: ISupportChat }
  >(REST_SUB_URL.SUPPORT_CHAT_UPDATE_STATUS.replace('{chatId}', chatId), {
    isResolved: true,
  });
  if (response.status && response.data?.data) {
    return response.data.data;
  }
  return null;
};

// // Mark a support chat as unresolved
// export const unresolveSupportChat = async (
//   chatId: string,
// ): Promise<ISupportChat | null> => {
//   const response = await API.Put<
//     { isResolved: boolean },
//     { data: ISupportChat }
//   >(REST_SUB_URL.SUPPORT_CHAT_RESOLVE.replace('{chatId}', chatId), {
//     isResolved: false,
//   });
//   if (response.status && response.data?.data) {
//     return response.data.data;
//   }
//   return null;
// };

// // Close a support chat
// export const closeSupportChat = async (
//   chatId: string,
// ): Promise<ISupportChat | null> => {
//   const response = await API.Post<void, { data: ISupportChat }>(
//     REST_SUB_URL.SUPPORT_CHAT_CLOSE.replace('{chatId}', chatId),
//     undefined,
//   );
//   if (response.status && response.data?.data) {
//     return response.data.data;
//   }
//   return null;
// };

export const markSupportMessagesAsRead = async (
  chatId: string,
): Promise<IReadMessage | null> => {
  const response = await API.Patch<IReadMessage, null>(
    `${REST_SUB_URL.SUPPORT_CHAT_MARK_READ.replace('{chatId}', chatId)}`,
  );
  if (response.status) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const updateSupportChatStatus = async (
  data: ISupportChatStatusUpdate,
) => {
  try {
    const response = await API.Put<
      { status: SupportStatus },
      { data: ISupportChat }
    >(
      `${REST_SUB_URL.SUPPORT_CHAT_UPDATE_STATUS.replace('{chatId}', data.id)}`,
      { status: data.status },
    );
    return response.data;
  } catch (error) {
    toast.error('Failed to update chat status');
    return null;
  }
};
