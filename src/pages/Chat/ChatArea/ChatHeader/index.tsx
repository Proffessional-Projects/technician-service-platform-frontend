import React from 'react';
import { BsChevronLeft } from 'react-icons/bs';

import { IMessage } from '@/@types/chat';
import ProfileBadge from '@/components/ProfileBadge';
import { Separator } from '@/components/ui/separator';
import { useChatContext } from '@/provider/ChatProvider';

interface ChatHeaderProps {
  onClose?: () => void;
  headerData?: {
    id?: string;
    fullName: string;
    profileImage: string;
    role: string;
  };
  setChatHistory?: React.Dispatch<React.SetStateAction<IMessage[]>>;
  chatHistory?: IMessage[];
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ onClose, headerData }) => {
  const { activeChat } = useChatContext();

  const recipient = activeChat;
  const Content = () => {
    return (
      <div className=' bg-white gap-4 pt-4 w-full flex flex-col'>
        <div className='flex flex-row gap-2 items-center'>
          <BsChevronLeft
            size={20}
            className='text-pigeon cursor-pointer'
            onClick={onClose}
          />
          <ProfileBadge
            name={
              headerData
                ? `${headerData?.fullName}`
                : `${recipient?.participantChat?.participant?.fullName}`
            }
            profilePicture={
              headerData
                ? `${headerData.profileImage}`
                : `${recipient?.participantChat?.participant?.profileImage}`
            }
            avatarClassName='size-8 md:size-9'
            attribute={`${recipient?.participantChat?.id}`}
            nameClassName='text-xs font-semibold text-black md:text-base'
            attributeClassName='text-greyishBlack font-semibold'
            description={recipient?.participantChat?.participant?.role}
          />
        </div>
        <Separator />
      </div>
    );
  };

  return <div className='flex items-center gap-4 w-full'>{Content()}</div>;
};

export default ChatHeader;
