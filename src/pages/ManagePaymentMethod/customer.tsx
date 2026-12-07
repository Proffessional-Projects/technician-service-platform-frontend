/* eslint-disable no-nested-ternary */
import { useEffect, useState } from 'react';

import { IUser } from '@/@types/auth';
import Loader from '@/components/Loader';
import { AddPaymentMethodModal } from '@/components/stripe/stripeCardElementModal';
import TaxInformationModal from '@/components/stripe/TaxInformationModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGenericQuery } from '@/hooks/useQueryData';
import { useAuth } from '@/provider/AuthProvider';
import { getCustomerTaxInfoFn } from '@/services/stripe';
import { getUserDetailsFromLS } from '@/utils/localstorage';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useQueryClient } from '@tanstack/react-query';

import PaymentMethods from './PaymentMethods';
import SecurityBanner from './SecurityBanner';
import TaxInformation from './TaxInformation';
// Initialize Stripe
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);

export function Customer() {
  const { setAuth } = useAuth();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isTaxModalOpen, setIsTaxModalOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState('');
  const queryClient = useQueryClient();

  const {
    data: taxInfo,
    isLoading: taxInfoLoading,
    isFetching: taxInfoFetching,
  } = useGenericQuery(['customerTechInformation'], getCustomerTaxInfoFn);

  const addPaymentMethod = () => {
    setIsPaymentModalOpen(false);
    setClientSecret('');
    queryClient.invalidateQueries({
      queryKey: ['getPaymentMethods'],
    });
  };

  const handleModalClose = () => setIsPaymentModalOpen(false);
  const handleClientSecret = (secret: string) => setClientSecret(secret);

  const updateTaxInfo = () => {
    setIsTaxModalOpen(false);
  };

  useEffect(() => {
    if (clientSecret) return setIsPaymentModalOpen(true);
    return setIsPaymentModalOpen(false);
  }, [clientSecret]);

  useEffect(() => {
    if (taxInfo) {
      const localUser = getUserDetailsFromLS() as IUser;
      if (!localUser?.taxInformation) {
        setAuth((prev) => {
          if (!prev) return null;
          const newUser: IUser = {
            ...prev.user,
            taxInformation: taxInfo,
          };
          return { ...prev, user: newUser };
        });
      }
    }
  }, [taxInfo]);

  return (
    <div className='space-y-6 h-full'>
      {/* Page header */}
      <div>
        <h2 className='text-2xl font-bold'>Payment & Tax Information</h2>
        <p className='text-[#667085]'>
          Manage your payment methods and tax details
        </p>
      </div>
      <Tabs defaultValue='payment'>
        <TabsList className='grid w-full grid-cols-2'>
          <TabsTrigger value='payment'>Account Info</TabsTrigger>
          <TabsTrigger value='tax'>Tax Info</TabsTrigger>
        </TabsList>
        {/* Payment methods section */}
        <TabsContent value='payment'>
          <PaymentMethods setClientSecret={handleClientSecret} />
          {/* Security information */}
          <SecurityBanner />
        </TabsContent>

        <TabsContent value='tax'>
          {/* Tax information section */}
          {taxInfoLoading ? (
            <Loader color='#6666FF' />
          ) : (
            <TaxInformation
              taxInfo={taxInfo || null}
              isPending={taxInfoFetching}
              setIsTaxModalOpen={() => setIsTaxModalOpen(true)}
            />
          )}
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {clientSecret && (
        <Elements
          stripe={stripePromise}
          options={{ clientSecret, appearance: { theme: 'stripe' } }}
        >
          <AddPaymentMethodModal
            isOpen={isPaymentModalOpen}
            onClose={handleModalClose}
            onAddPaymentMethod={addPaymentMethod}
          />
        </Elements>
      )}

      <TaxInformationModal
        isOpen={isTaxModalOpen}
        onClose={() => setIsTaxModalOpen(false)}
        onSubmit={updateTaxInfo}
        initialData={taxInfo}
      />
    </div>
  );
}

export default Customer;
