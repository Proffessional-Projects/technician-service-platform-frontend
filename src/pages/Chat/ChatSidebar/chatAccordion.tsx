import React, { useEffect, useState } from 'react';

import { IActiveChat, IChat } from '@/@types/chat';
import ProfileBadge from '@/components/ProfileBadge';
import StateIndicator from '@/components/StateIndicator';
import UnreadBadge from '@/components/UnreadBadge';
import { INDICATOR_STATE } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useChatContext } from '@/provider/ChatProvider';

interface Props {
  loading: boolean;
  searchText: string;
}

const ChatAccordion: React.FC<Props> = ({ loading, searchText }) => {
  const staticText = strings.chatScreen;
  const {
    chatList,
    activeChat,
    setIsBroadcastMessage,
    setActiveChat,
    setConversationId,
    chatHistory,
  } = useChatContext();

  const [, setOpenItems] = useState<string[]>([]);
  const chats = chatList || [];

  // Filter chats based on search text
  const filteredChats = chats.filter((chat) =>
    chat.participant?.fullName.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleChatClick = (chat: IActiveChat, conversationId: string) => {
    if (conversationId === activeChat?.participantChat.id) return;
    setActiveChat(chat);
    setConversationId(conversationId);
    setIsBroadcastMessage(false);
  };

  const getLastMessage = (chatId: string) => {
    const messages = chatHistory.filter((msg) => msg.chatId === chatId);
    return messages.length ? messages[messages.length - 1] : null;
  };

  useEffect(() => {
    if (!activeChat || !filteredChats.length) return;

    const activeConversation = filteredChats.find(
      (chat: IChat) => chat.id === activeChat?.participantChat?.id,
    );

    if (activeConversation?.id) {
      setConversationId(activeConversation.id);
      setOpenItems((prev) => [...new Set([...prev, activeConversation.id])]);
    }
  }, [activeChat, chats, setConversationId]);

  if (loading) return <StateIndicator state={INDICATOR_STATE.LOADING} />;
  if (!chats.length)
    return (
      <StateIndicator
        state={INDICATOR_STATE.EMPTY}
        noDataMessage={staticText.noChats}
        className='h-[90%] lg:h-full'
      />
    );

  const sortedChats = filteredChats.sort((a, b) => {
    const aTimestamp = a.lastMessage?.createdAt || a.createdAt;
    const bTimestamp = b.lastMessage?.createdAt || b.createdAt;
    return new Date(bTimestamp).getTime() - new Date(aTimestamp).getTime();
  });

  return (
    <div className='flex flex-col gap-2'>
      {sortedChats.map((chat: IChat) => {
        const { id: conversationId, participant } = chat;
        if (!participant) return null;

        const lastMessage = getLastMessage(conversationId) || chat.lastMessage;

        return (
          <div
            key={`Chat-${conversationId}`}
            className={cn(
              'bg-white hover:bg-greyWhite border-none m-2 p-2 pr-8 truncate flex justify-between items-center gap-2 cursor-pointer',
              {
                'bg-greyWhite':
                  activeChat?.participantChat?.id === conversationId,
              },
            )}
            onClick={() =>
              handleChatClick({ participantChat: { ...chat } }, conversationId)
            }
          >
            <ProfileBadge
              name={participant.fullName}
              profilePicture={participant.profileImage}
              nameClassName='font-semibold text-black'
              description={
                lastMessage?.content ||
                (lastMessage?.attachments && staticText.attachments) ||
                staticText.noMessages
              }
              avatarClassName='size-8 md:size-9 flex justify-center items-center'
              messageSendTime={lastMessage?.createdAt}
              bookingId={chat.booking?.readableId ?? ''}
            />
            <div className='flex flex-col items-center gap-1'>
              {chat?.unreadCount ? (
                <UnreadBadge count={chat?.unreadCount} />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default ChatAccordion;
