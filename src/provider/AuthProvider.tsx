import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import * as _ from 'lodash';

import { IUser, loggedInUserType } from '@/@types/auth';
import { USER_TYPE } from '@/constants';
import {
  getAuthTokenFromLS,
  getUserDetailsFromLS,
  setUserDetailToLS,
} from '@/utils/localstorage';
import { useQueryClient } from '@tanstack/react-query';

interface IAuthContextType {
  auth: loggedInUserType | null;
  setAuth: React.Dispatch<React.SetStateAction<loggedInUserType | null>>;
  setUser: () => void;
  isAdmin: boolean;
  isTechnician: boolean;
  isCustomer: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<IAuthContextType>({
  auth: null,
  setAuth: () => {},
  setUser: () => {},
  isAdmin: false,
  isTechnician: false,
  isCustomer: false,
  isAuthenticated: false,
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [auth, setAuth] = useState<loggedInUserType | null>(null);
  const queryClient = useQueryClient();

  const setUser = () => {
    const token = getAuthTokenFromLS();
    const user = getUserDetailsFromLS();
    if (token && user) {
      setAuth({ token: String(token), user: user as IUser });
    } else {
      queryClient.clear();
      setAuth(null);
    }
  };
  useEffect(() => {
    setUser();
  }, []);

  useEffect(() => {
    if (auth?.user && !_.isEqual(auth.user, getUserDetailsFromLS())) {
      setUserDetailToLS(auth?.user as IUser);
    }
  }, [auth]);

  useEffect(() => {
    /**
     * when technician completes onboarding:
     * - This makes sure user auth is updated in LS as well,
     * - If removed, only context will be updated but LS will be unaffected.
     *  */
    if (auth?.user && !_.isEqual(auth.user, getUserDetailsFromLS())) {
      setUserDetailToLS(auth?.user as IUser);
    }
  }, [auth]);

  const value = {
    auth,
    setUser,
    setAuth,
    isAdmin: auth?.user?.role === USER_TYPE.ADMIN,
    isTechnician: auth?.user?.role === USER_TYPE.TECHNICIAN,
    isCustomer: auth?.user?.role === USER_TYPE.CUSTOMER,
    isAuthenticated: Boolean(auth?.user && auth?.token),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): IAuthContextType => useContext(AuthContext);
