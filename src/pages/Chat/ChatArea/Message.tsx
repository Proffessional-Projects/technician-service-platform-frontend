import React, { useState } from 'react';

// import { BsCheckAll } from 'react-icons/bs';
import { IMessage, IParticipant } from '@/@types/chat';
import ProfileAvatar from '@/components/ProfileAvatar';
import { Typography } from '@/components/Typography';
import { urlRegex } from '@/constants/chat';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { getLocalDate } from '@/utils/dateTime';

import AttachmentPreview from './AttachmentPreview';

interface Props {
  message: IMessage;
  showAvatar: boolean;
  headerData: IParticipant;
}

const Message: React.FC<Props> = ({ message, showAvatar, headerData }) => {
  const { auth } = useAuth();
  const [expanded, setExpanded] = useState(false);
  const staticText = strings.chatScreen;
  const {
    chatId,
    attachments: files,
    from: sender,
    createdAt,
    content: text,
  } = message;

  const sentByLoggedInUser = sender === auth?.user?.id;
  const shouldShowExpandButton = text.length > 300;

  const formatMessageWithLinks = (text: string) => {
    const parts = text.split(urlRegex);

    return parts.map((part, index) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={index}
            href={part}
            target='_blank'
            rel='noopener noreferrer'
            className='text-primary underline break-all'
          >
            {part}
          </a>
        );
      }

      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div
      className={cn('w-full flex gap-2 md:gap-4', {
        'flex-row-reverse': sentByLoggedInUser,
      })}
    >
      <ProfileAvatar
        name={headerData ? `${headerData?.fullName}` : ''}
        src={headerData ? `${headerData?.profileImage}` : ''}
        className={cn('size-7 md:size-9 mb-6 self-end', {
          'opacity-0': !showAvatar,
        })}
        avatarClassName='size-7 md:size-9'
      />
      <div
        className={cn(
          'flex flex-col gap-0.5 items-start max-w-full lg:max-w-[60%]',
          {
            'self-end items-end': sentByLoggedInUser,
          },
        )}
      >
        {text ? (
          <div
            className={cn(
              'rounded-xl p-2 break-words max-w-[300px] lg:max-w-[100%]',
              {
                'bg-white border border-lightGrey text-SteelGray rounded-br-none':
                  sentByLoggedInUser,
                'bg-primary text-white rounded-bl-none': !sentByLoggedInUser,
              },
            )}
          >
            <Typography className='text-xs md:text-sm font-normal'>
              {formatMessageWithLinks(expanded ? text : text.slice(0, 300))}
              {shouldShowExpandButton && !expanded && '...'}
            </Typography>

            {shouldShowExpandButton && (
              <div className='mt-1'>
                <button
                  onClick={() => setExpanded(!expanded)}
                  className={`text-xs underline font-medium mt-1 ${
                    !sentByLoggedInUser ? 'text-white' : 'text-primary'
                  }`}
                >
                  {expanded ? staticText.readLess : staticText.readMore}
                </button>
              </div>
            )}
          </div>
        ) : null}

        <div
          className={cn('flex flex-wrap gap-3', {
            'flex-row-reverse': sentByLoggedInUser,
          })}
        >
          {files?.map((item, index) => (
            <AttachmentPreview
              key={`Attachment-${index}:${chatId}`}
              attachment={item}
            />
          ))}
        </div>
        <div className='flex gap-1'>
          <Typography
            className={cn('text-xs text-mouseGrey', {
              'self-end': sentByLoggedInUser,
            })}
          >
            {getLocalDate(createdAt, 'MMMM D, YYYY, hh:mm A')}
          </Typography>
          {/* {sentByLoggedInUser ? (
            <div
              className={cn({
                'text-primary': message.isRead,
                'text-lightGrey': !message.isRead,
              })}
            >
              <BsCheckAll size={16} />
            </div>
          ) : null} */}
        </div>
      </div>
    </div>
  );
};

export default Message;
