/* eslint-disable @typescript-eslint/no-explicit-any */
import { NavigateFunction } from 'react-router-dom';
import Axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';

import { strings } from '@/locales';
import { PUBLIC_ROUTES } from '@/routes';
import { clearStorage, getAuthToken } from '@/utils/localstorage';

import { IAPIResponse } from 'src/@types';

export const REST_URL = process.env.REACT_APP_BASE_URL || '';

export const axiosInstance = Axios.create({
  baseURL: REST_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor (optional, if additional request transformations are needed)
axiosInstance.interceptors.request.use(
  (config) => {
    // Add custom headers, tokens, etc., here if needed
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
export const setupAxiosInterceptors = (navigate: NavigateFunction) => {
  axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
      const errorMessage =
        (error.response?.data as { message?: string })?.message ||
        strings.errors.commonError;

      if (error.response?.status === 401) {
        clearStorage();
        navigate(PUBLIC_ROUTES.LOGIN);
      }

      return Promise.reject({
        data: null,
        status: false,
        message: errorMessage,
      });
    },
  );
};

export class API {
  private static handleResponse<RES>(
    response: AxiosResponse<RES>,
  ): IAPIResponse<RES> {
    return {
      data: response.data,
      status: true,
      message: (response as any)?.message,
    };
  }

  private static handleError<T>(error: unknown): IAPIResponse<T> {
    const axiosError = error as AxiosError<{ message?: string }>;
    return {
      data: null as T,
      status: false,
      message: String(
        axiosError.response?.data?.message ||
          axiosError.message ||
          strings.errors.commonError,
      ),
    };
  }

  static async Post<REQ, RES>(
    url: string,
    payload: REQ,
    isImage?: boolean,
  ): Promise<IAPIResponse<RES>> {
    try {
      const headers = await this.getHeaders();
      if (isImage) {
        headers['Content-Type'] = 'multipart/form-data';
      }
      const response = await axiosInstance.post<RES>(url, payload, { headers });
      return API.handleResponse(response);
    } catch (error) {
      return API.handleError(error);
    }
  }

  static async Get<RES>(url: string): Promise<IAPIResponse<RES>> {
    try {
      const headers = await this.getHeaders();
      const response = await axiosInstance.get<RES>(url, { headers });
      return API.handleResponse(response);
    } catch (error) {
      return API.handleError(error);
    }
  }

  static async Put<REQ, RES>(
    url: string,
    payload?: REQ,
  ): Promise<IAPIResponse<RES>> {
    try {
      const headers = await this.getHeaders();
      const response = await axiosInstance.put<RES>(url, payload, { headers });
      return API.handleResponse(response);
    } catch (error) {
      return API.handleError(error);
    }
  }

  static async Patch<REQ, RES>(
    url: string,
    payload?: REQ,
    config?: AxiosRequestConfig,
  ): Promise<IAPIResponse<RES>> {
    try {
      const headers = await this.getHeaders();
      const response = await axiosInstance.patch<RES>(url, payload, {
        ...config,
        headers,
      });
      return API.handleResponse(response);
    } catch (error) {
      return API.handleError(error);
    }
  }

  static async Delete<RES>(url: string): Promise<IAPIResponse<RES>> {
    try {
      const headers = await this.getHeaders();
      const response = await axiosInstance.delete<RES>(url, { headers });
      return API.handleResponse(response);
    } catch (error) {
      return API.handleError(error);
    }
  }

  static async getHeaders(): Promise<Record<string, string>> {
    const authToken = await this.getAuthToken();
    return {
      'Content-Type': 'application/json',
      'Authorization': authToken,
      'ngrok-skip-browser-warning': 'any',
    };
  }

  static async getAuthToken(): Promise<string> {
    const token = await getAuthToken();
    return `Bearer ${token}`;
  }
}
