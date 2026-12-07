import React, { useEffect } from 'react';

import { IChat, IParticipant } from '@/@types/chat';
import CustomModal from '@/components/CustomModal';
import { useGenericQuery } from '@/hooks/useQueryData';
import ChatArea from '@/pages/Chat/ChatArea';
import { useChatContext } from '@/provider/ChatProvider';
import { getChat } from '@/services/chat';
import { joinConversation } from '@/utils/chat';

interface ChatAreaModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onClose: () => void;
  data: IParticipant;
  chat?: IChat;
}

const ChatAreaModal: React.FC<ChatAreaModalProps> = ({
  isOpen,
  setIsOpen,
  onClose,
  data,
  chat,
}) => {
  const {
    setActiveChat,
    chatHistory,
    setChatHistory,
    chatList,
    setConversationId,
    setChatList,
  } = useChatContext();

  const { data: chatData } = useGenericQuery(['getCurrentChat', chat?.id], () =>
    getChat(chat?.id as string),
  );

  useEffect(() => {
    if (!chat?.id) return;
    let currentChat: IChat | null =
      (chatList || []).find((value) => value.id === chat?.id) || null;
    if (currentChat) {
      setActiveChat({ participantChat: currentChat });
      setConversationId(chat.id);
      return;
    }
    if (chatData?.chat) {
      setChatList((prev) => [...(prev || []), chatData.chat]);
      currentChat = chatData?.chat || null;
      setActiveChat({ participantChat: currentChat });
      joinConversation(chat.id);
      setConversationId(chat.id);
    }
  }, [chat?.id, chatData, chatList]);

  return (
    <CustomModal
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      customStyle='flex items-center justify-center'
      innerStyle='w-[calc(100vw-40px)] md:w-[calc(100vw-225px)] h-[calc(100vh-100px)] bg-white shadow-lg rounded-lg'
    >
      <ChatArea
        onClose={onClose}
        headerData={data}
        setChatHistory={setChatHistory}
        chatHistory={chatHistory}
      />
    </CustomModal>
  );
};

export default ChatAreaModal;
