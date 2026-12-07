import React from 'react';

import { sidebarOptions } from '@/constants/sidebar';
import { cn } from '@/lib/utils';
import { useAuth } from '@/provider/AuthProvider';
import { useSidebarContext } from '@/provider/SidebarProvider';
import { matchPath } from '@/utils/common';

import SidebarOption from './SidebarOption';

const SidebarFooter = () => {
  const { sidebarExpand } = useSidebarContext();
  const { isAdmin } = useAuth();

  const options = sidebarOptions();

  return (
    <div
      className={cn('mt-10 flex flex-col my-4 px-3 md:px-0', {
        'items-center w-12': !sidebarExpand,
        'w-full md:w-44': sidebarExpand,
        'w-full md:w-48': sidebarExpand && isAdmin,
      })}
    >
      {options.map((option) => {
        const selected = matchPath(location.pathname, option.location);
        return (
          <SidebarOption
            selected={selected}
            key={option.location}
            name={option.name}
            icon={option.icon}
            location={option.location}
            strokeColor={option.strokeColor}
          />
        );
      })}
    </div>
  );
};

export default SidebarFooter;
