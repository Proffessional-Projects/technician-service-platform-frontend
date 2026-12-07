/* eslint-disable max-lines */
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { IActiveChat, IChat, IMessage } from '@/@types/chat';
import { socket } from '@/config/socketConfig';
import { USER_TYPE } from '@/constants';
import { CHAT_SOCKET_EVENTS } from '@/constants/chat';
import { useGenericQuery } from '@/hooks/useQueryData';
import { getChatList } from '@/services/chat';
import { joinConversation, updateChatWithNewMessage } from '@/utils/chat';

import { useAuth } from './AuthProvider';
import { useSidebarContext } from './SidebarProvider';

interface IChatContext {
  activeChat: IActiveChat | null;
  setActiveChat: Dispatch<SetStateAction<IActiveChat | null>>;
  isBroadcastMessage: boolean;
  setIsBroadcastMessage: React.Dispatch<React.SetStateAction<boolean>>;
  conversationId: string;
  setConversationId: React.Dispatch<React.SetStateAction<string>>;
  chatList: IChat[] | null;
  setChatList: React.Dispatch<React.SetStateAction<IChat[] | null>>;
  unReadMessageCount: number;
  chatHistory: IMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<IMessage[]>>;
  setNewMessage: (msg: IMessage) => void;
}

const ChatContext = createContext<IChatContext>({
  activeChat: null,
  setActiveChat: () => {},
  isBroadcastMessage: false,
  setIsBroadcastMessage: () => {},
  conversationId: '',
  setConversationId: () => {},
  chatList: null,
  setChatList: () => {},
  unReadMessageCount: 0,
  chatHistory: [],
  setChatHistory: () => {},
  setNewMessage: () => {},
});

interface IChatProvider {
  children: React.ReactNode;
}

export const ChatProvider = ({ children }: IChatProvider) => {
  const { currentTab } = useSidebarContext();
  const { isAuthenticated, auth } = useAuth();

  const [conversationId, setConversationId] = useState('');
  const [isBroadcastMessage, setIsBroadcastMessage] = useState(false);
  const [chatList, setChatList] = useState<IChat[] | null>(null);
  const [activeChat, setActiveChat] = useState<IActiveChat | null>(null);
  const [chatHistory, setChatHistory] = useState<IMessage[]>([]);

  const { data } = useGenericQuery(['chatList'], getChatList, {
    enabled:
      !!isAuthenticated &&
      auth?.user?.role &&
      auth?.user?.role !== USER_TYPE.ADMIN,
    refetchOnWindowFocus: false,
  });

  // New setNewMessage function: appends a new message to chatHistory.
  const setNewMessage = (msg: IMessage) => {
    setChatHistory((prev) => [...prev, msg]);
  };

  useEffect(() => {
    if (data) {
      setChatList(data);
      data.forEach((chat: IChat) => {
        joinConversation(chat?.id);
      });
    }
  }, [data, setChatList]);

  useEffect(() => {
    if (isAuthenticated && auth?.user?.id && socket?.connected) {
      // Updated real‑time message listener
      socket.on(CHAT_SOCKET_EVENTS.RECEIVE_MESSAGE, (message) => {
        // Update the chat list with the new message data.
        updateChatWithNewMessage(message, setChatList, auth?.user?.id || '');
        // If the message is for the currently active chat, update its history.
        if (activeChat?.participantChat?.id === message.chatId) {
          setNewMessage(message);
        }
      });

      socket.on(CHAT_SOCKET_EVENTS.CHAT_DELETED, (chatData: { id: string }) => {
        // Update the chat list with the new message data.
        setChatList((prev) =>
          (prev || []).filter((chat) => chat.id !== chatData.id),
        );

        if (activeChat?.participantChat?.id === chatData.id) {
          setActiveChat(null);
          setChatHistory([]);
        }
      });

      socket.on(
        CHAT_SOCKET_EVENTS.PROFILE_UPDATED,
        (userData: { id: string; fullName: string; profileImage: string }) => {
          // Update chat list with new profile data
          setChatList((prev) =>
            (prev || []).map((chat) => {
              if (chat.participant?.id === userData.id) {
                return {
                  ...chat,
                  participant: {
                    ...chat.participant,
                    fullName: userData.fullName,
                    profileImage: userData.profileImage,
                  },
                };
              }
              return chat;
            }),
          );

          // Update active chat if needed
          if (activeChat?.participantChat?.participant?.id === userData.id) {
            setActiveChat((prev) =>
              prev
                ? {
                    ...prev,
                    participantChat: {
                      ...prev.participantChat,
                      participant: {
                        ...prev.participantChat.participant,
                        fullName: userData.fullName,
                        profileImage: userData.profileImage,
                      },
                    },
                  }
                : null,
            );
          }
        },
      );

      return () => {
        socket.off(CHAT_SOCKET_EVENTS.RECEIVE_MESSAGE);
        socket.off(CHAT_SOCKET_EVENTS.CHAT_DELETED);
        socket.off(CHAT_SOCKET_EVENTS.PROFILE_UPDATED);
      };
    }
    return undefined;
  }, [
    isAuthenticated,
    auth?.user?.id,
    socket,
    setChatList,
    activeChat,
    setNewMessage,
  ]);

  useEffect(() => {
    if (auth?.user?.id && socket?.connected) {
      socket.on(CHAT_SOCKET_EVENTS.NEW_CHAT, (chat: IChat) => {
        const isChatAvailable = (chatList || []).some(
          (chatData) => chatData.id === chat.id,
        );
        if (isChatAvailable) return;
        joinConversation(chat?.id);
        setChatList((prev) => [...(prev || []), chat]);
      });

      return () => {
        socket.off(CHAT_SOCKET_EVENTS.NEW_CHAT);
      };
    }
    return undefined;
  }, [auth?.user?.id, socket, setChatList, chatList]);

  // Derive unread count directly from chatList.
  const unReadMessageCount = useMemo(() => {
    if (!chatList) return 0;
    return chatList.reduce((acc, chat) => acc + (chat.unreadCount || 0), 0);
  }, [chatList]);

  // Reset active chat and conversationId when the tab changes
  useEffect(() => {
    if (currentTab !== 'chat') {
      setActiveChat(null);
      setConversationId('');
    }
  }, [currentTab]);

  const value = {
    activeChat,
    setActiveChat,
    isBroadcastMessage,
    setIsBroadcastMessage,
    conversationId,
    setConversationId,
    chatList,
    setChatList,
    unReadMessageCount,
    chatHistory,
    setChatHistory,
    setNewMessage,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChatContext = () => useContext(ChatContext);
