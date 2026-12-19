import { useMutation } from '@tanstack/react-query';
import type { RegisterRequest } from '@/contracts/authentication/auth.request';
import type { RegisterResponse } from '@/contracts/authentication/auth.response';
import { authService } from '@/services/auth.service';
import { notifyError, notifySuccess } from '@/utils/toast.utils';

export const useRegister = () =>
  useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: (payload) => authService.register(payload),
    onSuccess: () => {
      notifySuccess('Account created. Please sign in.');
    },
    onError: (err) => {
      notifyError(err);
    },
  });
