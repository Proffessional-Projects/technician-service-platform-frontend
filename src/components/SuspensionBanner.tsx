import React from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '@/provider/AuthProvider';
import { PUBLIC_ROUTES } from '@/routes';
import { clearStorage } from '@/utils/localstorage';

const SuspensionBanner = () => {
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();

  if (!auth?.user?.isSuspended || !auth?.user?.suspendedAt) {
    return null;
  }

  const handleLogout = () => {
    setAuth(null);
    clearStorage();
    navigate(PUBLIC_ROUTES.LOGIN);
  };

  // Format the suspension date
  const suspendedAt = new Date(auth.user.suspendedAt).toLocaleDateString(
    'en-US',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    },
  );

  return (
    <div className='w-full bg-red-500 text-white py-4 px-6 flex flex-col items-center justify-center'>
      <h3 className='text-xl font-bold mb-2'>Account Suspended</h3>
      <p className='text-center'>
        Your account was suspended on {suspendedAt}.<br />
        Reason: {auth.user.suspensionReason}
      </p>
      <button
        onClick={handleLogout}
        className='mt-2 bg-white text-red-500 px-4 py-1 rounded-md hover:bg-red-50 transition-colors'
      >
        Sign Out
      </button>
    </div>
  );
};

export default SuspensionBanner;
