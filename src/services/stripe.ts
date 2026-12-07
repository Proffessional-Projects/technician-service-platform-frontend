/* eslint-disable camelcase */
import toast from 'react-hot-toast';

import {
  ExpressCreateAccountDataType,
  ExpressSessionDataType,
  ITaxInformation,
} from '@/@types/auth';
import { TaxInfo } from '@/@types/invoice';
import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';

export const createExpressSession = async (payload: { account: string }) => {
  const response = await API.Post<{ account: string }, ExpressSessionDataType>(
    REST_SUB_URL.EXPRESS_LOGIN_SESSION,
    payload,
  );
  if (response.status && response?.data) {
    toast.success(response.message);
    return response?.data;
  }
  toast.error(response.message);
  return null;
};

export const createConnectedAccount = async (): Promise<{
  connectedAccount: ExpressCreateAccountDataType;
} | null> => {
  const response = await API.Post<
    object,
    { connectedAccount: ExpressCreateAccountDataType }
  >(`${REST_SUB_URL.CONNECTED_ACCOUNT}`, {});
  if (response.status && response?.data) {
    toast.success(response.message);
    const { connectedAccount } = response.data;
    return { connectedAccount };
  }
  toast.error(response.message);
  return null;
};

export const createOnboardingSession = async (payload: { account: string }) => {
  const response = await API.Post<{ account: string }, ExpressSessionDataType>(
    REST_SUB_URL.ONBOARDING_LINK,
    payload,
  );
  if (response.status && response?.data) {
    toast.success(response.message);
    return response?.data;
  }
  toast.error(response.message);
  return null;
};

export const updateConnectedAccount = async (account: string) => {
  const response = await API.Patch<
    { account: string },
    { connectedAccount: ExpressCreateAccountDataType }
  >(REST_SUB_URL.CONNECTED_ACCOUNT, { account });
  if (response.status && response?.data) {
    toast.success(response.message);
    return response?.data;
  }
  toast.error(response.message);
  return null;
};

export interface ILineItem {
  amount: number;
  description: string;
}
export interface IGenerateInvoice {
  lineItems: ILineItem[];
  dueDate: Date;
  bookingId: string;
  taxExempted: boolean;
}
interface IGenerateInvoiceResponse {
  invoiceId: string;
  invoiceNumber: string;
  invoiceUrl: string;
}
export const generateInvoiceFn = async (data: IGenerateInvoice) => {
  const response = await API.Post<IGenerateInvoice, IGenerateInvoiceResponse>(
    REST_SUB_URL.GENERATE_INVOICE,
    { ...data },
  );

  if (!response.status || !response.data) {
    const error = response.message;
    throw new Error(`Failed to create invoice ${error}`);
  }

  return response.data;
};

interface ISetupIntentResponse {
  clientSecret: string;
  id: string;
}
export const generateSetupIntentFn =
  async (): Promise<ISetupIntentResponse> => {
    const response = await API.Post<object, ISetupIntentResponse>(
      REST_SUB_URL.CREATE_SETUP_INTENT,
      {},
    );

    if (!response.status || !response.data) {
      const error = response.message;
      throw new Error(`Failed to create setup intent: ${error}`);
    }

    return response.data;
  };

interface IPaymentMethodsResponse {
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  isPreferred: string;
  country: string;
  cardholder: string;
}

export const getPaymentMethodsFn = async (): Promise<
  IPaymentMethodsResponse[] | null
> => {
  const response = await API.Get<IPaymentMethodsResponse[]>(
    REST_SUB_URL.GET_PAYMENT_METHODS,
  );

  return response.data;
};

interface IRemovePaymentMethod {
  id: string;
}
export const removePaymentMethodFn = async (
  id: string,
): Promise<IRemovePaymentMethod | null> => {
  const response = await API.Delete<IRemovePaymentMethod>(
    REST_SUB_URL.REMOVE_PAYMENT_METHOD.replace('{id}', id),
  );

  return response.data;
};

interface ICustomerTaxResponse {
  updatedCustomer: { address: object; metadata: { businessName: string } };
  taxId?: { type: string; id: string };
}
export const createCustomerTaxInfoFn = async (
  data: TaxInfo,
): Promise<TaxInfo | null> => {
  const response = await API.Post<TaxInfo, ICustomerTaxResponse>(
    REST_SUB_URL.CUSTOMER_TAX_INFO_ALTERNATE,
    data,
  );

  if (response.data) {
    toast.success(response.message);

    return {
      address: response.data.updatedCustomer.address,
      taxId: response.data.taxId?.id,
      taxIdType: response.data.taxId?.type,
      businessName: response.data.updatedCustomer.metadata.businessName,
      documents: [],
    } as TaxInfo;
  }
  toast.error(response.message);
  return null;
};

export const getCustomerTaxInfoFn =
  async (): Promise<ITaxInformation | null> => {
    const response = await API.Get<ITaxInformation>(
      REST_SUB_URL.CUSTOMER_TAX_INFO,
    );
    if (!Array.isArray(response.data)) {
      return response.data;
    }
    return null;
  };
