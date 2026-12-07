/* eslint-disable max-lines */
import { ReactElement } from 'react';
import { UserIcon } from 'lucide-react';

import {
  ArchiveBookIcon,
  ChatIcon,
  DashboardIcon,
  HelpCenterIcon,
  JobIcon,
  LogoutIcon,
  NotificationIcon,
  ReceiptIcon,
  SettingIcon,
} from '@/assets/svgs';
import TechnicalSupport from '@/assets/svgs/TechnicalSupport';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';

import { USER_TYPE } from '.';
export interface SidebarItem {
  name: string;
  icon: ReactElement;
  location: string;
  roles: Record<USER_TYPE, boolean>;
  strokeColor?: string;
  selectedStrokeColor?: string;
}

// Utility function to assign roles
const withRoles = (roles: USER_TYPE[]): Record<USER_TYPE, boolean> => {
  return roles.reduce(
    (acc, role) => {
      acc[role] = true;
      return acc;
    },
    {} as Record<USER_TYPE, boolean>,
  );
};

// Custom hook to generate sidebar items
export const useSidebarItems = (): SidebarItem[] => {
  const {
    bookings,
    availableJobs,
    acceptedJobs,
    dashboard,
    userManagement,
    invoices,
    jobManagement,
    chat,
    invoicingAndPayment,
    supportChat,
  } = strings.sidebarRoutes;
  const {
    BOOKINGS,
    AVAILABLE_JOBS,
    ACCEPTED_JOBS,
    INVOICES,
    CHAT,
    DASHBOARD,
    USER_MANAGEMENT,
    JOB_MANAGEMENT,
    PAYMENT_INVOICING,
    SUPPORT_CHAT,
  } = ROUTES;

  return [
    {
      name: bookings,
      icon: <ArchiveBookIcon />,
      location: BOOKINGS,
      roles: withRoles([USER_TYPE.CUSTOMER]),
      strokeColor: 'group-hover:text-primary',
      selectedStrokeColor: 'text-primary',
    },
    {
      name: availableJobs,
      icon: <ArchiveBookIcon />,
      location: AVAILABLE_JOBS,
      roles: withRoles([USER_TYPE.TECHNICIAN]),
      strokeColor: 'group-hover:text-primary',
      selectedStrokeColor: 'text-primary',
    },
    {
      name: acceptedJobs,
      icon: <JobIcon />,
      location: ACCEPTED_JOBS,
      roles: withRoles([USER_TYPE.TECHNICIAN]),
      strokeColor: 'group-hover:text-primary',
      selectedStrokeColor: 'text-primary',
    },
    {
      name: dashboard,
      icon: <DashboardIcon />,
      location: DASHBOARD,
      roles: withRoles([USER_TYPE.ADMIN]),
      strokeColor: 'group-hover:text-primary',
      selectedStrokeColor: 'text-primary',
    },
    {
      name: userManagement,
      icon: <UserIcon />,
      location: USER_MANAGEMENT,
      roles: withRoles([USER_TYPE.ADMIN]),
      strokeColor: 'group-hover:text-white',
      selectedStrokeColor: 'text-white',
    },
    {
      name: jobManagement,
      icon: <JobIcon />,
      location: JOB_MANAGEMENT,
      roles: withRoles([USER_TYPE.ADMIN]),
      strokeColor: 'group-hover:text-primary',
      selectedStrokeColor: 'text-primary',
    },
    {
      name: invoicingAndPayment,
      icon: <ReceiptIcon />,
      location: PAYMENT_INVOICING,
      roles: withRoles([USER_TYPE.ADMIN]),
      strokeColor: 'group-hover:text-primary',
      selectedStrokeColor: 'text-primary',
    },
    {
      name: invoices,
      icon: <ReceiptIcon />,
      location: INVOICES,
      roles: withRoles([USER_TYPE.CUSTOMER, USER_TYPE.TECHNICIAN]),
      strokeColor: 'group-hover:text-primary',
      selectedStrokeColor: 'text-primary',
    },
    {
      name: chat,
      icon: <ChatIcon />,
      location: CHAT,
      roles: withRoles([USER_TYPE.CUSTOMER, USER_TYPE.TECHNICIAN]),
      strokeColor: 'group-hover:text-primary',
      selectedStrokeColor: 'text-primary',
    },
    {
      name: supportChat,
      icon: <TechnicalSupport />,
      location: SUPPORT_CHAT,
      roles: withRoles([
        USER_TYPE.CUSTOMER,
        USER_TYPE.TECHNICIAN,
        USER_TYPE.ADMIN,
      ]),
      strokeColor: 'group-hover:text-white',
      selectedStrokeColor: 'text-white',
    },
  ];
};

export const sidebarOptions = () => {
  const staticText = strings.sidebarRoutes;
  const { NOTIFICATIONS, HELP_CENTER, SETTINGS } = ROUTES;

  return [
    {
      icon: <NotificationIcon />,
      name: staticText.notifications,
      location: NOTIFICATIONS,
      strokeColor: 'group-hover:text-white',
      selectedStrokeColor: 'text-primary',
    },
    {
      icon: <SettingIcon />,
      name: staticText.settings,
      location: SETTINGS,
      strokeColor: 'group-hover:text-white',
      selectedStrokeColor: 'text-white',
    },
    {
      icon: <HelpCenterIcon />,
      name: staticText.helpCenter,
      location: HELP_CENTER,
      strokeColor: 'group-hover:text-white',
      selectedStrokeColor: 'text-primary',
    },
    {
      icon: <LogoutIcon />,
      name: staticText.logout,
      location: '/login',
      strokeColor: 'text-tomatoRed group-hover:text-white',
      selectedStrokeColor: 'text-primary',
    },
  ];
};
