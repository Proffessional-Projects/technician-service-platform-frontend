import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

import { IUser } from '@/@types/auth';
import { USER_TYPE } from '@/constants';
import { useAuth } from '@/provider/AuthProvider';

import AuthWrapper from '../pages/Auth/components/AuthWrapper';

import { ROUTES } from '.';

interface PublicRouteProps {
  element: React.ReactNode;
}

const PublicRoute: React.FC<PublicRouteProps> = ({ element }) => {
  const { isAuthenticated, auth } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    const { role } = auth?.user as IUser;

    const redirectTo =
      location.state?.from ||
      (role === USER_TYPE.ADMIN && ROUTES.DASHBOARD) ||
      (role === USER_TYPE.CUSTOMER && ROUTES.BOOKINGS) ||
      (role === USER_TYPE.TECHNICIAN && ROUTES.AVAILABLE_JOBS);

    return <Navigate to={redirectTo} />;
  }

  return <AuthWrapper>{element}</AuthWrapper>;
};

export default PublicRoute;
