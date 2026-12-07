import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // To access state

import { IChat, IMessage } from '@/@types/chat';
import { useAuth } from '@/provider/AuthProvider';
import { useChatContext } from '@/provider/ChatProvider';
import { useSidebarContext } from '@/provider/SidebarProvider';
import { getChat } from '@/services/chat';
import { joinConversation, receiveMessage } from '@/utils/chat';
import { useQueryClient } from '@tanstack/react-query';

import ChatArea from './ChatArea';
import ChatSidebar from './ChatSidebar';
import StartChattingAnimationView from './StartChattingAnimationView';

const ChatScreen: React.FC = () => {
  const { setSidebarExpand } = useSidebarContext();
  const {
    activeChat,
    setActiveChat,
    conversationId,
    setIsBroadcastMessage,
    chatHistory,
    setChatHistory,
    chatList, // Assuming you have the chat list in your context
    setChatList,
    setConversationId,
  } = useChatContext();
  const queryClient = useQueryClient();
  const { auth } = useAuth();
  const navigate = useNavigate(); // Use this hook to access state

  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      const isScreenSmall = window.innerWidth < 1024;
      if (isScreenSmall && !isSmallScreen) {
        setIsSmallScreen(true);
      } else if (!isScreenSmall && isSmallScreen) {
        setIsSmallScreen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isSmallScreen]);

  const location = useLocation(); // Use this hook to access state

  // const isSmallScreen = window.innerWidth < 1024;
  const showChatArea = !!activeChat;

  const handleGoBack = () => {
    setActiveChat(null);
    setIsBroadcastMessage(false);
  };

  // Extract chatId from state
  useEffect(() => {
    const state = location.state as { id: string }; // Get the state passed during navigation
    const chatIdFromState = state?.id;

    if (chatIdFromState) {
      const chat = (chatList || []).find((chat) => chat.id === chatIdFromState); // Find chat by `id`
      if (chat) {
        setActiveChat({ participantChat: chat }); // Set the active chat based on the state
      } else {
        setActiveChat(null);
        getChat(chatIdFromState).then((response) => {
          joinConversation((response?.chat as IChat)?.id);
          if (response?.chat) {
            setChatList((prev) => [...(prev || []), response.chat]);
            setActiveChat({ participantChat: response.chat });
            setConversationId(response?.chat?.id);
          }
        });
      }
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, chatList, setActiveChat]); // Dependencies to ensure it reacts to changes in state and chatList

  useEffect(() => {
    setSidebarExpand(false);
    return () => {
      setSidebarExpand(true);
    };
  }, []);

  useEffect(() => {
    const handleNewMessage = (newMessage: IMessage) => {
      // Check if the message is valid
      if (!isValidMessage(newMessage)) {
        return;
      }

      // Check if the message is for the active chat
      if (!isValidParticipant(newMessage)) {
        return;
      }

      if (activeChat && newMessage.to === auth?.user?.id) {
        // Update read status in real-time
        const updatedMessage = { ...newMessage, isRead: true };
        addMessageToChatHistory(updatedMessage);

        // Call API to persist read status
        // if (newMessage.id) {
        //   markMessagesAsRead(newMessage.id);
        // }
      } else {
        addMessageToChatHistory(newMessage);
      }
    };

    const isValidMessage = (newMessage: IMessage) => {
      return (
        (newMessage.to === auth?.user?.id ||
          newMessage.from === auth?.user?.id) &&
        newMessage.chatId === activeChat?.participantChat?.id &&
        activeChat?.participantChat?.customerUserId &&
        activeChat?.participantChat?.technicianUserId
      );
    };

    const isValidParticipant = (newMessage: IMessage) => {
      return (
        // Allow messages for both customer and technician
        (activeChat?.participantChat?.customerUserId === newMessage.to ||
          activeChat?.participantChat?.customerUserId === newMessage.from) &&
        (activeChat?.participantChat?.technicianUserId === newMessage.from ||
          activeChat?.participantChat?.technicianUserId === newMessage.to)
      );
    };

    const addMessageToChatHistory = (newMessage: IMessage) => {
      const messageId = newMessage.id;
      setChatHistory((prevChatHistory) => {
        const isDuplicate = prevChatHistory.some((msg) => msg.id === messageId);
        if (isDuplicate) {
          return prevChatHistory;
        }
        return [...prevChatHistory, newMessage];
      });
    };

    receiveMessage(handleNewMessage);
  }, [conversationId, queryClient, activeChat, auth?.user?.id]);

  return (
    <div className='h-full flex'>
      {!isSmallScreen ? (
        <>
          <ChatSidebar />
          {showChatArea ? (
            <ChatArea
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
            />
          ) : (
            <StartChattingAnimationView />
          )}
        </>
      ) : (
        <>
          {showChatArea ? (
            <div className='flex flex-col gap-2 w-full'>
              <ChatArea
                chatHistory={chatHistory}
                setChatHistory={setChatHistory}
                onClose={handleGoBack}
              />
            </div>
          ) : (
            <ChatSidebar />
          )}
        </>
      )}
    </div>
  );
};
export default ChatScreen;
