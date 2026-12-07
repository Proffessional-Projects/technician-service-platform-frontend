import React from 'react';

import { ISupportChat } from '@/@types/chat';
import ProfileBadge from '@/components/ProfileBadge';
import StateIndicator from '@/components/StateIndicator';
import UnreadBadge from '@/components/UnreadBadge';
import { INDICATOR_STATE } from '@/constants';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useSupportChat } from '@/provider/SupportChatProvider';

interface Props {
  loading: boolean;
  searchText: string;
}

const SupportChatList: React.FC<Props> = ({ loading, searchText }) => {
  const staticText = strings.supportChat;
  const { chatList, activeChat, setActiveChat } = useSupportChat();

  if (loading) return <StateIndicator state={INDICATOR_STATE.LOADING} />;
  if (!chatList.length)
    return (
      <StateIndicator
        state={INDICATOR_STATE.EMPTY}
        noDataMessage={staticText.noChats}
        className='h-[90%] lg:h-full'
      />
    );

  const filteredChats = chatList.filter((chat) =>
    chat.participant?.fullName.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleChatClick = (chat: ISupportChat) => {
    if (chat.id === activeChat?.id) return;
    setActiveChat(chat);
  };

  const sortedChats = filteredChats.sort((a, b) => {
    const aTimestamp = a.lastMessage?.createdAt || a.createdAt;
    const bTimestamp = b.lastMessage?.createdAt || b.createdAt;
    return new Date(bTimestamp).getTime() - new Date(aTimestamp).getTime();
  });

  return (
    <div className='flex flex-col gap-2'>
      {sortedChats.map((chat) => (
        <div
          key={`SupportChat-${chat.id}`}
          className={cn(
            'bg-white hover:bg-greyWhite border-none m-2 p-2 pr-8 truncate flex justify-between items-center gap-2 cursor-pointer',
            {
              'bg-greyWhite': activeChat?.id === chat.id,
            },
          )}
          onClick={() => handleChatClick(chat)}
        >
          <ProfileBadge
            name={chat.participant.fullName}
            profilePicture={chat.participant.profileImage}
            nameClassName='font-semibold text-black'
            description={chat.subject}
            avatarClassName='size-8 md:size-9 flex justify-center items-center'
            bookingId={chat.bookingId ?? ''}
          />
          <div className='flex flex-col items-center gap-1'>
            {chat.unreadCount > 0 && <UnreadBadge count={chat.unreadCount} />}
            <span
              className={cn('text-xs px-2 py-1 rounded', {
                'bg-green-100 text-green-800': chat.status === 'OPEN',
                'bg-yellow-100 text-yellow-800': chat.status === 'RESOLVED',
                'bg-red-100 text-red-800': chat.status === 'CLOSED',
              })}
            >
              {chat.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SupportChatList;
