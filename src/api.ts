import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { toast } from 'react-toastify';

import { Token } from './utils';
import { isDemoMode } from './data-mode';
import { createDemoAdapter } from './demo/adapter';

declare module 'axios' {
  interface AxiosRequestConfig {
    errorHandledInView?: boolean;
  }
}

const BACKEND_URL = 'https://10.react.htmlacademy.pro/six-cities';
const REQUEST_TIMEOUT = 5000;

export const createAPI = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
    ...(isDemoMode ? { adapter: createDemoAdapter() } : {}),
  });

  api.interceptors.request.use(
    (config: AxiosRequestConfig) => {
      const token = isDemoMode ? '' : Token.get();

      if (token) {
        config.headers['x-token'] = token;
      }

      return config;
    }
  );

  api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (!error.config?.errorHandledInView) {
        toast.dismiss();
        toast.warn(error.response?.data?.error || error.message);
      }

      return Promise.reject(error);
    }
  );

  return api;
};
