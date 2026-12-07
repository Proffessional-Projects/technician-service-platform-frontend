/* eslint-disable max-lines */
import React from 'react';

import { ScrollArea } from '@/components/ui/scrollArea';
import { USER_TYPE } from '@/constants';
import { useAuth } from '@/provider/AuthProvider';

import Customer from './customer';
import Technician from './technician';

const ManagePaymentMethod: React.FC = () => {
  // add role based payment methods for customers and technicians
  const { auth, setAuth } = useAuth();
  const user = auth?.user;
  const isTechnician = user && user?.role === USER_TYPE.TECHNICIAN;
  return (
    <ScrollArea className='h-full'>
      {user && isTechnician ? (
        <Technician {...{ auth, setAuth }} />
      ) : (
        <Customer />
      )}
    </ScrollArea>
  );
};

export default ManagePaymentMethod;
