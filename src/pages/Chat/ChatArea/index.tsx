/* eslint-disable max-lines */
import React, { useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import { IMessage, IParticipant, IReadMessage } from '@/@types/chat';
import CircularLoader from '@/components/ClipLoader';
import { useGenericMutation } from '@/hooks/useMutationData';
import { useChatContext } from '@/provider/ChatProvider';
import { getChatById, readChatMessages, sendMessage } from '@/services/chat';

import ChatHeader from './ChatHeader';
import ChatLoadingState from './ChatLoadingState';
import Message from './Message';
import MessageInput from './MessageInput';

export interface ChatAreaProps {
  onClose?: () => void;
  setChatHistory: React.Dispatch<React.SetStateAction<IMessage[]>>;
  chatHistory: IMessage[];
  headerData?: IParticipant;
}

const ChatArea: React.FC<ChatAreaProps> = ({
  onClose,
  setChatHistory,
  chatHistory,
  headerData,
}) => {
  const { activeChat, setChatList, chatList } = useChatContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(false);

  const fetchMessages = useGenericMutation<string, IMessage[]>(
    async (chatId) =>
      ((await getChatById(chatId)) as unknown as IMessage[]) || [],
    { onSuccess: (messages) => setChatHistory(messages) },
  );

  useEffect(() => {
    if (activeChat?.participantChat?.id) {
      fetchMessages.mutate(activeChat.participantChat.id);
    }
  }, [activeChat]);

  const sendMessageMutation = useGenericMutation<FormData, IMessage | null>(
    async (payload) => (await sendMessage(payload)) ?? null,
  );

  const markChatAsReadMutation = useGenericMutation<
    string,
    IReadMessage | null
  >(async (chatId) => await readChatMessages(chatId), {
    onSuccess: (success, variable) => {
      if (success) {
        setChatList((prev) =>
          (prev ?? []).map((value) =>
            value.id === variable ? { ...value, unreadCount: 0 } : value,
          ),
        );
      }
    },
  });

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  const handleSendMessage = async (message: string, attachments: File[]) => {
    const formData = new FormData();
    formData.append('content', message);
    formData.append('chatId', activeChat?.participantChat?.id || 'conv_1');
    attachments.forEach((file) => formData.append('files', file));

    await sendMessageMutation.mutateAsync(formData);

    if (isAtBottom) {
      setTimeout(scrollToBottom, 100);
    }
    // Optimistically update chatList: reset unreadCount for active chat immediately.
    if (activeChat?.participantChat?.id) {
      setChatList((prev) =>
        (prev ?? []).map((chat) =>
          chat.id === activeChat.participantChat.id
            ? { ...chat, unreadCount: 0 }
            : chat,
        ),
      );
      const chat = chatList?.find(
        (chat) => chat.id === activeChat.participantChat.id,
      );
      if (chat?.unreadCount) {
        markChatAsReadMutation.mutate(activeChat.participantChat.id);
      }
    }
  };

  const markAsRead = () => {
    if (!containerRef.current) return;

    const { scrollTop } = containerRef.current;

    const isNearBottom = scrollTop >= -1;

    if (
      isNearBottom &&
      !isAtBottom &&
      chatList?.find((chat) => chat.id === activeChat?.participantChat?.id)
        ?.unreadCount
    ) {
      markChatAsReadMutation.mutate(activeChat?.participantChat?.id ?? '');
    }
    return isNearBottom;
  };
  const handleScroll = () => {
    if (!containerRef.current) return;

    setIsAtBottom(markAsRead() ?? false);
  };

  useEffect(() => {
    const scrollDiv = containerRef.current;
    if (!scrollDiv) return;

    const { scrollHeight, clientHeight } = scrollDiv;

    if (
      scrollHeight <= clientHeight &&
      chatList?.find((chat) => chat.id === activeChat?.participantChat?.id)
        ?.unreadCount
    ) {
      markChatAsReadMutation.mutate(activeChat?.participantChat?.id ?? '');
    }

    scrollDiv.addEventListener('scroll', handleScroll);
    return () => scrollDiv.removeEventListener('scroll', handleScroll);
  }, [chatHistory, activeChat, isAtBottom, chatList]);

  useEffect(() => {
    setIsAtBottom(false);
    const abc = setTimeout(() => {
      markAsRead();
    }, 1000);
    return () => clearTimeout(abc);
  }, [activeChat]);

  return (
    <div className='flex flex-col h-full w-full lg:w-4/6 bg-silentSea gap-4 p-2'>
      <ChatHeader
        onClose={onClose}
        headerData={headerData}
        setChatHistory={setChatHistory}
        chatHistory={chatHistory}
      />
      <div
        ref={containerRef}
        id='scrollableDiv'
        className='h-full overflow-y-auto flex flex-col-reverse'
      >
        {fetchMessages.status === 'pending' ? (
          <ChatLoadingState />
        ) : (
          <InfiniteScroll
            dataLength={chatHistory.length}
            next={() => {}}
            hasMore={false}
            loader={<CircularLoader />}
            scrollableTarget='scrollableDiv'
            style={{ display: 'flex', flexDirection: 'column' }}
            inverse={false}
            className='flex flex-col gap-4'
          >
            {chatHistory.map((item, index) => (
              <Message
                key={`Message-${index}`}
                message={item}
                showAvatar={
                  index === chatHistory.length - 1 ||
                  chatHistory[index + 1]?.from !== item.from
                }
                headerData={item?.sender?.profile as IParticipant}
              />
            ))}
          </InfiniteScroll>
        )}
      </div>
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default ChatArea;
