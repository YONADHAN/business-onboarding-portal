import type { AxiosError } from 'axios';
import { AppError } from '@/api/app_error';
import type { ApiError } from '@/types/api';

export const ERROR_MESSAGES = {
  NETWORK: 'Unable to reach the server. Please check your connection and try again.',
  UNAUTHORIZED: 'Your session has expired. Please sign in again.',
  FORBIDDEN: "You don't have permission to do this.",
  NOT_FOUND: "We couldn't find what you were looking for.",
  CONFLICT: 'This action is not allowed in the current state.',
  PAYLOAD_TOO_LARGE: 'The file is too large. Maximum size is 5 MB.',
  TOO_MANY_REQUESTS: 'Too many requests. Please wait a moment and try again.',
  SERVER: 'Something went wrong on our side. Please try again later.',
  DEFAULT: 'Something went wrong. Please try again.',
  VALIDATION: 'Please check the highlighted fields.',
} as const;

const STATUS_MESSAGES: Record<number, string> = {
  401: ERROR_MESSAGES.UNAUTHORIZED,
  403: ERROR_MESSAGES.FORBIDDEN,
  404: ERROR_MESSAGES.NOT_FOUND,
  409: ERROR_MESSAGES.CONFLICT,
  413: ERROR_MESSAGES.PAYLOAD_TOO_LARGE,
  429: ERROR_MESSAGES.TOO_MANY_REQUESTS,
};

const TECHNICAL_PATTERNS: readonly RegExp[] = [
  /^request failed with status\s+code/i,
  /error:/i,
  /econn/i,
  /mongo/i,
  /cast to objectid/i,
  /jwt/i,
  /token/i,
  /zoderror/i,
  /^\s*at\s.+\(.+\)/m,
  /\bat\s+\S+\s+\(.+:\d+:\d+\)/,
  /internal server error/i,
  /timeout of \d+ms exceeded/i,
  /network error/i,
];

const SERVER_ERROR_MIN_STATUS = 500;

export const isTechnicalMessage = (message: string): boolean =>
  TECHNICAL_PATTERNS.some((pattern) => pattern.test(message));

const getCleanMessage = (message: string | undefined): string | null => {
  const trimmed = message?.trim();
  return trimmed && !isTechnicalMessage(trimmed) ? trimmed : null;
};

interface FriendlyErrorInput {
  status?: number;
  message?: string;
  isNetworkError?: boolean;
}

export const getFriendlyErrorMessage = ({ status, message, isNetworkError = false }: FriendlyErrorInput): string => {
  if (isNetworkError || status === undefined) {
    return ERROR_MESSAGES.NETWORK;
  }
  if (status >= SERVER_ERROR_MIN_STATUS) {
    return ERROR_MESSAGES.SERVER;
  }
  return getCleanMessage(message) ?? STATUS_MESSAGES[status] ?? ERROR_MESSAGES.DEFAULT;
};

const getCleanFieldErrors = (errors: Record<string, string> | undefined): Record<string, string> | undefined => {
  if (!errors) {
    return undefined;
  }
  const entries = Object.entries(errors).map(([field, message]): [string, string] => [
    field,
    getCleanMessage(message) ?? 'This value is not valid.',
  ]);
  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
};

export const toAppError = (error: AxiosError<ApiError>): AppError => {
  const status = error.response?.status;
  const data = error.response?.data;
  const message = getFriendlyErrorMessage({
    status,
    message: data?.message,
    isNetworkError: !error.response,
  });
  return new AppError(message, status, getCleanFieldErrors(data?.errors));
};

export const getErrorMessage = (error: unknown): string =>
  error instanceof AppError ? error.message : ERROR_MESSAGES.DEFAULT;
