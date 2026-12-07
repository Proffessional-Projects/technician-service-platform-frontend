import React, { useMemo } from 'react';

import { USER_TYPE } from '@/constants';
import { cn } from '@/lib/utils';
import { useAuth } from '@/provider/AuthProvider';
import { useSidebarContext } from '@/provider/SidebarProvider';
import { matchPath } from '@/utils/common';

import { SidebarItem, useSidebarItems } from '../../constants/sidebar';

import SidebarOption from './SidebarOption';

// Utility function to check role permissions
const hasAccess = (
  item: SidebarItem,
  isAdmin: boolean,
  isTechnician: boolean,
  isCustomer: boolean,
): boolean => {
  return (
    (isAdmin && item.roles[USER_TYPE.ADMIN]) ||
    (isTechnician && item.roles[USER_TYPE.TECHNICIAN]) ||
    (isCustomer && item.roles[USER_TYPE.CUSTOMER])
  );
};

const SidebarTabs = () => {
  const { sidebarExpand } = useSidebarContext();
  const { isAdmin, isTechnician, isCustomer } = useAuth();
  const sidebarItems = useSidebarItems();

  const filteredItems: SidebarItem[] = useMemo(() => {
    return sidebarItems.filter((item) =>
      hasAccess(item, isAdmin, isTechnician, isCustomer),
    );
  }, [sidebarItems, isAdmin, isTechnician, isCustomer]);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
      }}
      className={cn('mt-4 flex flex-col w-44 px-3 md:px-0', {
        'items-center w-12': !sidebarExpand,
        'w-full md:w-44': sidebarExpand,
        'w-full md:w-48': sidebarExpand && isAdmin,
      })}
    >
      {filteredItems.map((item) => {
        const selected = matchPath(location.pathname, item.location);
        return (
          <SidebarOption
            key={item.location}
            selected={selected}
            icon={item.icon}
            name={item.name}
            location={item.location}
            strokeColor={item.strokeColor}
            selectedStrokeColor={item.selectedStrokeColor}
          />
        );
      })}
    </div>
  );
};

export default SidebarTabs;
