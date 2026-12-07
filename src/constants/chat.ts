import { IChat, IChatResponse, IMessageNotification } from '@/@types/chat';

export const urlRegex = /(https?:\/\/[^\s]+)/g;

export enum CHAT_SOCKET_EVENTS {
  SEND_MESSAGE = 'sendMessage',
  RECEIVE_MESSAGE = 'receiveMessage',
  JOIN_CHAT = 'joinChat',
  JOINED_CONVERSATION = 'joinedConversation',
  LEAVE_CONVERSATION = 'leaveConversation',
  MESSAGE_NOTIFICATION = 'messageNotification',
  NEW_NOTIFICATION = 'newNotification',
  MESSAGE_READ = 'messageRead',
  NEW_CHAT = 'newChat',
  SUPPORT_MESSAGE_RECEIVED = 'supportMessageReceived',
  SUPPORT_MESSAGE = 'supportMessage',
  NEW_SUPPORT_CHAT = 'newSupportChat',
  SUPPORT_MESSAGE_READ = 'supportMessageRead',
  SUPPORT_CHAT_STATUS_UPDATED = 'supportChatStatusUpdated',
  CHAT_DELETED = 'chatDeleted',
  PROFILE_UPDATED = 'profileUpdated',
}

export const messageNotification = (
  messageAlert: IMessageNotification,
  allChats: IChat[],
  chatList: IChatResponse | null,
  // setChatList: React.Dispatch<React.SetStateAction<IChatResponse | null>>,
  // queryClient: QueryClient,
) => {
  if (chatList) {
    const existingChat = allChats.find(
      (chat) => chat.id === messageAlert.conversationId,
    );
    if (existingChat) {
      // eslint-disable-next-line no-console
      console.log('Existing chat found');
    }
  }
};
