/* eslint-disable max-lines */

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  ISupportChat,
  ISupportChatStatusUpdate,
  ISupportMessage,
  SupportStatus,
} from '@/@types/chat';
import { socket } from '@/config/socketConfig';
import { CHAT_SOCKET_EVENTS } from '@/constants/chat';
import { useGenericQuery } from '@/hooks/useQueryData';
import { getSupportChats } from '@/services/supportChat';
import {
  joinConversation,
  updateSupportChatWithNewMessage,
} from '@/utils/chat';

import { useAuth } from './AuthProvider';
import { useSidebarContext } from './SidebarProvider';

interface ISupportChatContext {
  chatList: ISupportChat[];
  setChatList: React.Dispatch<React.SetStateAction<ISupportChat[]>>;
  activeChat: ISupportChat | null;
  setActiveChat: React.Dispatch<React.SetStateAction<ISupportChat | null>>;
  messages: ISupportMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ISupportMessage[]>>;
  unreadCount: number;
  setNewMessage: (msg: ISupportMessage) => void;
}

const SupportChatContext = createContext<ISupportChatContext>({
  chatList: [],
  setChatList: () => {},
  activeChat: null,
  setActiveChat: () => {},
  messages: [],
  setMessages: () => {},
  unreadCount: 0,
  setNewMessage: () => {},
});

export const SupportChatProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, auth } = useAuth();
  const { currentTab } = useSidebarContext();

  const [chatList, setChatList] = useState<ISupportChat[]>([]);
  const [activeChat, setActiveChat] = useState<ISupportChat | null>(null);
  const [messages, setMessages] = useState<ISupportMessage[]>([]);

  // Fetch chats
  const { data: fetchedChats } = useGenericQuery(
    ['supportChats'],
    getSupportChats,
    {
      enabled: !!isAuthenticated,
      refetchOnWindowFocus: false,
    },
  );

  // New setNewMessage function to append new messages
  const setNewMessage = (msg: ISupportMessage) => {
    setMessages((prev) => [...prev, msg]);
  };

  // Update chat list when new chats are fetched
  useEffect(() => {
    if (fetchedChats) {
      setChatList(fetchedChats);
      fetchedChats.forEach((chat: ISupportChat) => {
        joinConversation(chat?.id);
      });
    }
  }, [fetchedChats]);

  // Handle real-time message updates
  useEffect(() => {
    if (isAuthenticated && auth?.user?.id && socket?.connected) {
      // Listen for new messages
      socket.on(CHAT_SOCKET_EVENTS.SUPPORT_MESSAGE_RECEIVED, (message) => {
        updateSupportChatWithNewMessage(
          message,
          setChatList,
          auth?.user?.id || '',
        );
        if (activeChat?.id === message.supportChatId) {
          setNewMessage(message);
        }
      });

      // Listen for new support chats
      socket.on(CHAT_SOCKET_EVENTS.NEW_SUPPORT_CHAT, (chat: ISupportChat) => {
        const isChatAvailable = chatList.some(
          (existingChat) => existingChat.id === chat.id,
        );
        if (!isChatAvailable) {
          joinConversation(chat.id);
          setChatList((prev) => [...prev, chat]);
          if (chat.participant?.id === chat.adminId) {
            setActiveChat(chat);
          }
        }
      });

      // Listen for chat status updates
      socket.on(
        CHAT_SOCKET_EVENTS.SUPPORT_CHAT_STATUS_UPDATED,
        (chatStatus: ISupportChatStatusUpdate) => {
          setChatList((prev) =>
            chatStatus.status === SupportStatus.CLOSED
              ? prev.filter((chat) => chat.id !== chatStatus.id)
              : prev.map((chat) =>
                  chat.id === chatStatus.id
                    ? { ...chat, status: chatStatus.status }
                    : chat,
                ),
          );

          // If this is the active chat, update its status or clear it if closed
          if (activeChat?.id === chatStatus.id) {
            if (chatStatus.status === SupportStatus.CLOSED) {
              setActiveChat(null);
              setMessages([]);
            } else {
              setActiveChat((prev) =>
                prev ? { ...prev, status: chatStatus.status } : null,
              );
            }
          }
        },
      );

      // Listen for support chat status updates
      socket.on(
        CHAT_SOCKET_EVENTS.SUPPORT_MESSAGE_READ,
        ({ chatId, readBy }) => {
          if (readBy !== auth.user.id) {
            setChatList((prev) =>
              prev.map((chat) =>
                chat.id === chatId ? { ...chat, unreadCount: 0 } : chat,
              ),
            );
          }
        },
      );

      socket.on(
        CHAT_SOCKET_EVENTS.PROFILE_UPDATED,
        (userData: { id: string; fullName: string; profileImage: string }) => {
          console.log('------- updating profile ------->', userData);
          // Update chat list with new profile data
          setChatList((prev) =>
            prev.map((chat) => {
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
          if (activeChat?.participant?.id === userData.id) {
            setActiveChat((prev) =>
              prev
                ? {
                    ...prev,
                    participant: {
                      ...prev.participant,
                      fullName: userData.fullName,
                      profileImage: userData.profileImage,
                    },
                  }
                : null,
            );
          }
        },
      );

      return () => {
        socket.off(CHAT_SOCKET_EVENTS.SUPPORT_MESSAGE_RECEIVED);
        socket.off(CHAT_SOCKET_EVENTS.NEW_SUPPORT_CHAT);
        socket.off(CHAT_SOCKET_EVENTS.SUPPORT_CHAT_STATUS_UPDATED);
        socket.off(CHAT_SOCKET_EVENTS.SUPPORT_MESSAGE_READ);
        socket.off(CHAT_SOCKET_EVENTS.PROFILE_UPDATED);
      };
    }
    return () => {};
  }, [isAuthenticated, auth?.user?.id, socket, activeChat, chatList]);

  // Calculate total unread count
  const unreadCount = useMemo(() => {
    return chatList.reduce((acc, chat) => acc + (chat.unreadCount || 0), 0);
  }, [chatList]);

  // Reset active chat when tab changes
  useEffect(() => {
    if (currentTab !== 'supportChat') {
      setActiveChat(null);
      setMessages([]);
    }
  }, [currentTab]);

  return (
    <SupportChatContext.Provider
      value={{
        chatList,
        setChatList,
        activeChat,
        setActiveChat,
        messages,
        setMessages,
        unreadCount,
        setNewMessage,
      }}
    >
      {children}
    </SupportChatContext.Provider>
  );
};

export const useSupportChat = () => useContext(SupportChatContext);
