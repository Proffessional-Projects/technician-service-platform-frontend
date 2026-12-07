import React, { useEffect, useState } from 'react';

import { useSidebarContext } from '@/provider/SidebarProvider';
import { useSupportChat } from '@/provider/SupportChatProvider';

import StartChattingAnimationView from '../Chat/StartChattingAnimationView';

import SupportChatArea from './SupportChatArea';
import SupportChatSidebar from './SupportChatSidebar';

const SupportChatScreen: React.FC = () => {
  const { activeChat } = useSupportChat();
  const { setSidebarExpand } = useSidebarContext();
  const showChatArea = !!activeChat;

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

  useEffect(() => {
    setSidebarExpand(false);
    return () => {
      setSidebarExpand(true);
    };
  }, []);

  return (
    <div className='h-full flex'>
      {!isSmallScreen ? (
        <>
          <SupportChatSidebar />
          {showChatArea ? (
            <SupportChatArea
              chatId={activeChat.id}
              status={activeChat.status}
            />
          ) : (
            <StartChattingAnimationView />
          )}
        </>
      ) : (
        <>
          {showChatArea ? (
            <div className='flex flex-col gap-2 w-full'>
              <SupportChatArea
                chatId={activeChat.id}
                status={activeChat.status}
              />
            </div>
          ) : (
            <SupportChatSidebar />
          )}
        </>
      )}
    </div>
  );
};

export default SupportChatScreen;
