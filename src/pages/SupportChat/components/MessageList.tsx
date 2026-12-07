import React from 'react';

import { ISupportMessage } from '@/@types/chat';
import Message from '@/pages/SupportChat/components/Message';
import { getLocalDate } from '@/utils/dateTime';

interface Props {
  messages: ISupportMessage[];
}

const MessageList: React.FC<Props> = ({ messages }) => {
  if (!messages.length) {
    return (
      <div className='flex items-center justify-center h-full'>
        <p className='text-gray-500'>No messages yet</p>
      </div>
    );
  }

  const sortedMessages = [...messages].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );

  // Group messages by date
  const groupedMessages = sortedMessages.reduce<{
    [key: string]: ISupportMessage[];
  }>((groups, message) => {
    const date =
      getLocalDate(message.createdAt, 'YYYY-MM-DD') || 'Unknown Date';
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(message);
    return groups;
  }, {});

  return (
    <div>
      {Object.entries(groupedMessages).map(([date, dateMessages]) => (
        <div key={date} className='space-y-4'>
          <div className='flex justify-center'>
            <span className='text-xs text-gray-500 bg-white px-2 py-1 rounded'>
              {getLocalDate(date, 'MMMM D, YYYY')}
            </span>
          </div>
          {dateMessages.map((message, index) => {
            const nextMessage = dateMessages[index + 1];
            const showAvatar =
              !nextMessage || nextMessage.senderId !== message.senderId;

            return (
              <Message
                key={message.id}
                message={message}
                showAvatar={showAvatar}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default MessageList;
