import React from 'react';
import { RxHamburgerMenu } from 'react-icons/rx';
import { useNavigate } from 'react-router-dom';

import Logo from '@/assets/svgs/logoBlackIcon.svg';
import { USER_TYPE } from '@/constants';
import { cn } from '@/lib/utils';
import { useAuth } from '@/provider/AuthProvider';
import { useSidebarContext } from '@/provider/SidebarProvider';
import { ROUTES } from '@/routes';
import { snakeToTitleCase } from '@/utils/common';

import { Button } from './ui/button';
import ProfileBadge from './ProfileBadge';

const Header = () => {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const { setSidebarExpand, sidebarExpand, isSmallScreen } =
    useSidebarContext();

  return (
    <div className='relative'>
      <div
        className={cn(
          'flex justify-between items-center w-full px-4 md:px-8 h-[72px] bg-primary border-b-greyWhite border-b',
          { 'justify-end': sidebarExpand },
        )}
      >
        <div
          className={cn('w-[100px] md:hidden', {
            hidden: isSmallScreen && sidebarExpand,
          })}
          onClick={() => navigate(ROUTES.BOOKINGS)}
        >
          <img src={Logo} alt='Logo' className='size-10' />
        </div>
        <Button
          variant='ghost'
          size='icon'
          className={cn('size-8 ', {
            hidden: sidebarExpand || isSmallScreen,
          })}
          onClick={() => setSidebarExpand((prev) => !prev)}
        />
        <div className='flex gap-4 md:gap-8 justify-between items-center'>
          <RxHamburgerMenu
            className='md:hidden text-white'
            onClick={() => setSidebarExpand(true)}
          />
          <ProfileBadge
            name={`${auth?.user?.profile?.fullName}`}
            profilePicture={auth?.user?.profile?.profileImage as string}
            attribute={snakeToTitleCase(
              (auth?.user?.role === USER_TYPE.ADMIN
                ? USER_TYPE.ADMIN
                : auth?.user?.role
              )?.toLowerCase(),
            )}
            className='hidden md:flex'
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
