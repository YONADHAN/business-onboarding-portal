import { useMutation } from '@tanstack/react-query';
import type { VerifyOtpRequest } from '@/contracts/authentication/auth.request';
import type { VerifyOtpResponse } from '@/contracts/authentication/auth.response';
import { authService } from '@/services/auth.service';
import { notifyError, notifySuccess } from '@/utils/toast.utils';

export const useVerifyOtp = () =>
  useMutation<VerifyOtpResponse, Error, VerifyOtpRequest>({
    mutationFn: (payload) => authService.verifyOtp(payload),
    onSuccess: () => {
      notifySuccess('Email verified');
    },
    onError: (err) => {
      notifyError(err);
    },
  });
