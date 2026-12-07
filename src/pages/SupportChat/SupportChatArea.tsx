/* eslint-disable max-lines */
import React, { useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import {
  ISupportChatStatusUpdate,
  ISupportMessage,
  SupportStatus,
} from '@/@types/chat';
import CircularLoader from '@/components/ClipLoader';
import Loader from '@/components/Loader';
import { Button } from '@/components/ui/button';
import { useGenericMutation } from '@/hooks/useMutationData';
import { useAuth } from '@/provider/AuthProvider';
import { useSupportChat } from '@/provider/SupportChatProvider';
import {
  getSupportMessages,
  markSupportMessagesAsRead,
  sendSupportMessage,
  updateSupportChatStatus,
} from '@/services/supportChat';

import ChatHeader from '../Chat/ChatArea/ChatHeader';
import ChatLoadingState from '../Chat/ChatArea/ChatLoadingState';
import MessageInput from '../Chat/ChatArea/MessageInput';

import MessageList from './components/MessageList';

interface Props {
  chatId: string;
  status: 'OPEN' | 'RESOLVED' | 'CLOSED';
  onClose?: () => void;
}

const SupportChatArea: React.FC<Props> = ({ chatId, status, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const {
    messages,
    setMessages,
    chatList,
    activeChat,
    setNewMessage,
    setChatList,
  } = useSupportChat();
  const { auth } = useAuth();
  const isAdmin = auth?.user?.role === 'ADMIN';

  const { mutate: fetchMessages, isPending: isLoading } = useGenericMutation<
    string,
    ISupportMessage[]
  >(
    async (chatId) =>
      ((await getSupportMessages(chatId)) as unknown as ISupportMessage[]) ||
      [],
    {
      onSuccess: (messages) => {
        setMessages(messages);
      },
    },
  );

  useEffect(() => {
    if (activeChat?.id) {
      fetchMessages(activeChat.id);
    }
  }, [activeChat]);

  const { mutate: markAsReadMutation } = useGenericMutation<string, void>(
    async (chatId: string) => {
      await markSupportMessagesAsRead(chatId);
    },
    {
      onSuccess: (_, chatId) => {
        setChatList((prev) =>
          prev.map((chat) =>
            chat.id === chatId ? { ...chat, unreadCount: 0 } : chat,
          ),
        );
      },
    },
  );

  const { mutateAsync: sendMessage } = useGenericMutation(
    (data: { content: string; files?: File[] }) =>
      sendSupportMessage({ ...data, chatId }),
    {
      onSuccess: (response) => {
        if (response) {
          setNewMessage(response);
          markAsReadMutation(chatId);
          if (isAtBottom) {
            setTimeout(scrollToBottom, 100);
          }
        }
      },
    },
  );

  const { mutate: updateStatus, isPending: isUpdatingStatus } =
    useGenericMutation((data: ISupportChatStatusUpdate) =>
      updateSupportChatStatus(data),
    );

  const markAsRead = () => {
    if (!containerRef.current) return;

    const { scrollTop } = containerRef.current;

    const isNearBottom = scrollTop >= -1;

    if (
      isNearBottom &&
      !isAtBottom &&
      chatList?.find((chat) => chat.id === activeChat?.id)?.unreadCount
    ) {
      markAsReadMutation(activeChat?.id ?? '');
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
      chatList?.find((chat) => chat.id === activeChat?.id)?.unreadCount
    ) {
      markAsReadMutation(activeChat?.id ?? '');
    }

    scrollDiv.addEventListener('scroll', handleScroll);
    return () => scrollDiv.removeEventListener('scroll', handleScroll);
  }, [messages, activeChat, isAtBottom, chatList]);

  useEffect(() => {
    setIsAtBottom(false);
    const abc = setTimeout(() => {
      markAsRead();
    }, 1000);
    return () => clearTimeout(abc);
  }, [activeChat]);

  const handleSendMessage = async (content: string, attachments?: File[]) => {
    await sendMessage({
      content,
      files: attachments,
    });
  };

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  const getStatusButtonText = () => {
    if (isUpdatingStatus) return 'Updating...';
    return status === SupportStatus.OPEN ? 'Mark as Resolved' : 'Reopen Chat';
  };

  const renderStatusButtons = () => {
    if (status === SupportStatus.CLOSED) return null;

    return (
      <div className='flex justify-end px-4'>
        <div className='flex gap-2'>
          <Button
            variant='outline'
            disabled={isUpdatingStatus}
            onClick={() =>
              updateStatus({
                id: chatId,
                status:
                  status === SupportStatus.OPEN
                    ? SupportStatus.RESOLVED
                    : SupportStatus.OPEN,
              })
            }
          >
            {getStatusButtonText()}
          </Button>

          {isAdmin && (
            <Button
              variant='destructive'
              disabled={isUpdatingStatus}
              onClick={() =>
                updateStatus({ id: chatId, status: SupportStatus.CLOSED })
              }
            >
              {isUpdatingStatus ? <Loader /> : 'Close Chat'}
            </Button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className='flex flex-col h-full w-full lg:w-4/6 bg-silentSea gap-4 p-2'>
      <ChatHeader onClose={onClose} headerData={activeChat?.participant} />
      {renderStatusButtons()}

      <div
        ref={containerRef}
        id='scrollableDiv'
        className='h-full overflow-y-auto flex flex-col-reverse'
      >
        {isLoading ? (
          <ChatLoadingState />
        ) : (
          <InfiniteScroll
            dataLength={messages.length}
            next={() => {}}
            hasMore={false}
            loader={<CircularLoader />}
            scrollableTarget='scrollableDiv'
            style={{ display: 'flex', flexDirection: 'column' }}
            className='flex flex-col gap-4'
            inverse={false}
          >
            <MessageList messages={messages} />
          </InfiniteScroll>
        )}
      </div>

      {status === SupportStatus.OPEN && (
        <MessageInput onSendMessage={handleSendMessage} />
      )}
    </div>
  );
};

export default SupportChatArea;
