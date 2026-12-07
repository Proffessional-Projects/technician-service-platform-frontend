import React, { ReactElement } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { useChatContext } from '@/provider/ChatProvider';
import { useNotification } from '@/provider/NotificationProvider';
import { useSidebarContext } from '@/provider/SidebarProvider';
import { useSupportChat } from '@/provider/SupportChatProvider';
import { PUBLIC_ROUTES, ROUTES } from '@/routes';
import { clearStorage } from '@/utils/localstorage';

import OptionText, { IOptionText } from './OptionText';

interface ISidebarOption extends IOptionText {
  location: string;
  icon: ReactElement;
  selected?: boolean;
  name: string;
  strokeColor?: string;
  selectedStrokeColor?: string;
}

const SidebarOption = ({
  selected,
  name,
  icon,
  location,
  strokeColor,
  selectedStrokeColor,
}: ISidebarOption) => {
  const { setCurrentTab, setSidebarExpand, isSmallScreen } =
    useSidebarContext();
  const { setAuth } = useAuth();
  const staticText = strings.sidebarRoutes;
  const navigate = useNavigate();
  const { unreadCount } = useNotification();
  const { unReadMessageCount } = useChatContext();
  const { unreadCount: unReadSupportMessageCount } = useSupportChat();
  const handleLogout = () => {
    setAuth(null);
    clearStorage();
    navigate(PUBLIC_ROUTES.LOGIN);
  };

  const handleOnClick = () => {
    setCurrentTab(name);
    if (name === staticText.logout) {
      handleLogout();
      return;
    }
    if (isSmallScreen) setSidebarExpand(false);
  };

  return (
    <Link
      to={location}
      onClick={handleOnClick}
      className={cn(
        'flex min-w-fit items-center py-2 px-3 rounded-xl my-1 justify-between transition-colors group hover:bg-primary hover:text-white',
        { 'bg-primary text-white font-bold': selected },
      )}
    >
      <div className='flex items-center gap-3 relative'>
        <div
          className={cn(
            'w-5 text-base transition-colors',
            selected
              ? selectedStrokeColor || 'text-white'
              : strokeColor || 'text-SteelGray',
          )}
        >
          {React.cloneElement(icon)}
        </div>
        <OptionText
          name={name}
          selected={selected}
          className={cn(
            'group-hover:text-white',
            {
              'text-red-500': name === strings.sidebarRoutes.logout,
            },
            { 'text-white': name !== strings.sidebarRoutes.logout && selected },
            {
              'text-SteelGray group-hover:text-white':
                name !== strings.sidebarRoutes.logout && !selected,
            },
          )}
        />
        <span
          className={cn(
            'absolute top-0 left-1 w-2.5 h-2.5 bg-red-500 rounded-full hidden',
            {
              inline:
                (unreadCount > 0 && location === ROUTES.NOTIFICATIONS) ||
                (unReadMessageCount > 0 && location === ROUTES.CHAT) ||
                (unReadSupportMessageCount > 0 &&
                  location === ROUTES.SUPPORT_CHAT),
            },
            {
              'left-0':
                (unReadMessageCount > 0 && location === ROUTES.CHAT) ||
                (unReadSupportMessageCount > 0 &&
                  location === ROUTES.SUPPORT_CHAT),
            },
          )}
        ></span>
      </div>
    </Link>
  );
};

export default SidebarOption;
