import { toast } from 'sonner';
import { isAppError } from '@/api/app_error';
import { ERROR_MESSAGES, getErrorMessage } from '@/utils/error.utils';

export const notifyError = (error: unknown): void => {
  if (isAppError(error) && error.fieldErrors) {
    toast.error(ERROR_MESSAGES.VALIDATION);
    return;
  }
  toast.error(getErrorMessage(error));
};

export const notifySuccess = (message: string): void => {
  toast.success(message);
};
