import {
  IChat,
  IMessage,
  IMessageNotification,
  ISupportChat,
  ISupportMessage,
} from '@/@types/chat';
import { socket } from '@/config/socketConfig';
import { CHAT_SOCKET_EVENTS } from '@/constants/chat';
const joinedConversations = new Set();

export const convertFilesToBuffers = async (files: File[]) => {
  const buffers = await Promise.all(
    files.map(
      (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            resolve({
              buffer: reader.result,
              originalname: file.name,
              mimetype: file.type,
              size: file.size,
            });
          };
          reader.onerror = reject;
          reader.readAsArrayBuffer(file);
        }),
    ),
  );
  return buffers;
};

export const joinConversation = (chatId: string) => {
  if (joinedConversations.has(chatId)) {
    return;
  }
  joinedConversations.add(chatId);
  socket.emit(CHAT_SOCKET_EVENTS.JOIN_CHAT, { chatId });
};
// Leave a conversation (room)
export const leaveConversation = (conversationId: string) => {
  socket.emit(CHAT_SOCKET_EVENTS.LEAVE_CONVERSATION, { conversationId });
};

// Listen for incoming messages
export const receiveMessage = (callback: (message: IMessage) => void) => {
  socket.on(CHAT_SOCKET_EVENTS.RECEIVE_MESSAGE, (message) => {
    callback(message);
  });
};

export const markMessagesAsRead = (chatId: string) => {
  socket.emit('MARK_MESSAGES_READ', { chatId });
};

export const receiveMessageReadStatus = (
  callback: (data: { chatId: string }) => void,
) => {
  socket.on('MESSAGES_READ', callback);
};

export const messageNotification = (
  messageAlert: IMessageNotification,
  chatList: IChat[] | null,
  setChatList: React.Dispatch<React.SetStateAction<IChat[] | null>>,
) => {
  if (!chatList?.length) return;

  setChatList((prevList) => {
    if (!prevList) return prevList;

    return prevList.map((chat) => {
      if (chat.id === messageAlert.conversationId) {
        return {
          ...chat,
          unreadCount: (chat.unreadCount || 0) + 1,
        };
      }
      return chat;
    });
  });
};

// Update chat list with new message and count
export const updateChatWithNewMessage = (
  message: IMessage,
  setChatList: React.Dispatch<React.SetStateAction<IChat[] | null>>,
  userId: string,
) => {
  setChatList((prevList) => {
    return (prevList ?? []).map((chat) => {
      if (chat.id === message.chatId) {
        return {
          ...chat,
          lastMessage: {
            attachments: message.attachments?.[0] || { name: '', url: '' },
            content: message.content || '',
            id: message.id || '',
            createdAt: message.createdAt || new Date().toISOString(),
            sender: {
              fullName: message.sender?.profile.fullName || '',
              profileImage: message.sender?.profile.profileImage || '',
              role: message.sender?.role || '',
            },
            isRead: message.isRead || false,
          },
          unreadCount:
            (chat.unreadCount || 0) + (message.from === userId ? 0 : 1),
        };
      }
      return chat;
    });
  });
};

export const updateSupportChatWithNewMessage = (
  message: ISupportMessage,
  setChatList: React.Dispatch<React.SetStateAction<ISupportChat[] | []>>,
  userId: string,
) => {
  setChatList((prevList) => {
    return (prevList ?? []).map((chat) => {
      if (chat.id === message.supportChatId) {
        return {
          ...chat,
          lastMessage: {
            attachments: [message.attachments?.[0] || { name: '', url: '' }],
            content: message.content || '',
            id: message.id || '',
            createdAt: message.createdAt || new Date().toISOString(),
            senderId: message.senderId || '',
            sender: {
              profile: {
                fullName: message.sender?.profile.fullName || '',
                profileImage: message.sender?.profile.profileImage || '',
                role: message.sender?.profile?.role || '',
              },
            },

            supportChatId: message.supportChatId || '',
            isRead: message.isRead || false,
          },
          unreadCount:
            (chat.unreadCount || 0) + (message.senderId === userId ? 0 : 1),
        };
      }
      return chat;
    });
  });
};
