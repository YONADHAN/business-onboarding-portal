import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { AUTH_ENDPOINTS, ENDPOINTS } from '@/api/endpoints';
import { store } from '@/store/store';
import { clearUser } from '@/store/slices/auth_slice';
import type { ApiError } from '@/types/api';

interface RetriableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const axiosClient = axios.create({
  baseURL,
  withCredentials: true,
});

export const refreshClient = axios.create({
  baseURL,
  withCredentials: true,
});

let refreshPromise: Promise<void> | null = null;

const refreshSession = (): Promise<void> => {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post(ENDPOINTS.AUTH.REFRESH)
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

const isAuthEndpoint = (url?: string): boolean =>
  AUTH_ENDPOINTS.some((endpoint) => url?.endsWith(endpoint));

const normaliseError = (error: AxiosError<ApiError>): AxiosError<ApiError> => {
  const message = error.response?.data?.message;
  if (message) {
    error.message = message;
  }
  return error;
};

axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;
    const status = error.response?.status;
    const isUnauthorized = status === 401 || status === 403;

    if (
      !originalRequest ||
      !isUnauthorized ||
      originalRequest._retry ||
      isAuthEndpoint(originalRequest.url)
    ) {
      return Promise.reject(normaliseError(error));
    }

    originalRequest._retry = true;

    try {
      await refreshSession();
      return axiosClient(originalRequest);
    } catch {
      store.dispatch(clearUser());
      return Promise.reject(normaliseError(error));
    }
  },
);
