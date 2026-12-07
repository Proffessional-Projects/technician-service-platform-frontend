/* eslint-disable max-lines */
import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { loggedInUserType } from '@/@types/auth';
import Loader from '@/components/Loader';
import { Button } from '@/components/ui/button';
import { strings } from '@/locales';
import {
  createConnectedAccount,
  createExpressSession,
  createOnboardingSession,
  updateConnectedAccount,
} from '@/services/stripe';

const Technician: React.FC<{
  auth: loggedInUserType;
  setAuth: React.Dispatch<React.SetStateAction<loggedInUserType | null>>;
}> = ({ auth, setAuth }) => {
  const [loading, setLoading] = useState(false);
  const [onboardingStarted, setOnboardingStarted] = useState(false);

  const connectedAccount = auth?.user?.ConnectedAccount;
  const connectedAccountId = connectedAccount?.connectedAccountId ?? '';
  const staticText = strings.managePaymentMethods.technician;

  const { search, pathname } = useLocation();
  const navigate = useNavigate();
  const searchParams = useMemo(() => new URLSearchParams(search), [search]);

  const cleanUp = (param: string) => {
    searchParams.delete(param);
    navigate({ pathname, search: searchParams.toString() });
  };

  const handleDashboardSession = async () => {
    if (connectedAccountId && connectedAccount?.onBoardingComplete) {
      setLoading(true);
      try {
        const data = await createExpressSession({
          account: connectedAccountId,
        });
        if (data?.url) window.open(data.url);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCreateAccount = async () => {
    setLoading(true);
    try {
      const data = await createConnectedAccount();
      if (auth && data?.connectedAccount) {
        setAuth({
          user: { ...auth.user, ConnectedAccount: data.connectedAccount },
          token: auth.token,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOnBoarding = async () => {
    setLoading(true);
    setOnboardingStarted(true);
    try {
      const data = await createOnboardingSession({
        account: connectedAccountId,
      });
      if (data?.url) window.location.href = data.url;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (connectedAccount && !loading) {
      const success = searchParams.get('success');
      const refresh = searchParams.get('refresh');

      const updateAccount = async () => {
        setLoading(true);
        try {
          const data = await updateConnectedAccount(connectedAccountId);
          if (data?.connectedAccount) {
            setAuth({
              ...auth,
              user: { ...auth.user, ConnectedAccount: data.connectedAccount },
            });
          }
        } finally {
          setLoading(false);
          setOnboardingStarted(false);
          cleanUp('success');
        }
      };

      if (success) updateAccount();
      if (refresh) {
        handleOnBoarding();
        cleanUp('refresh');
      }
    }
  }, []);

  if (loading) {
    return (
      <div className='size-full p-6 flex items-center justify-center bg-gray-50 rounded-xl'>
        <Loader color='#2B8ABC' size={16} />
      </div>
    );
  }

  return (
    <div className='max-w-xl p-6 flex flex-col gap-4  bg-gray-50 rounded-xl'>
      {/* Header */}
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-lg font-semibold text-gray-800'>
          {staticText.title}
        </h1>
      </div>
      {/* Connect Account */}
      {!connectedAccountId && (
        <Button
          disabled={loading}
          onClick={handleCreateAccount}
          variant='default'
          className='text-white'
        >
          {staticText.addNew}
        </Button>
      )}

      {/* Onboarding */}
      {connectedAccountId && !connectedAccount?.onBoardingComplete && (
        <div className='flex flex-col gap-4 items-start'>
          <h2>Add information to start accepting money</h2>
          <Button
            disabled={loading || onboardingStarted}
            onClick={handleOnBoarding}
          >
            Complete onboarding
          </Button>
        </div>
      )}

      {/* Account Management */}
      {connectedAccount?.onBoardingComplete && (
        <>
          <div className='border border-gray-300 rounded-md bg-white p-4'>
            <div className='flex justify-between items-center'>
              <div className='flex items-center gap-3'>
                <span className='text-indigo-600 font-medium'>
                  {staticText.paymentMethod}
                </span>
              </div>
              <Button onClick={handleDashboardSession}>
                {staticText.title}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Technician;
