import { useMutation } from '@tanstack/react-query';
import type { SendOtpRequest } from '@/contracts/authentication/auth.request';
import type { SendOtpResponse } from '@/contracts/authentication/auth.response';
import { authService } from '@/services/auth.service';
import { notifyError, notifySuccess } from '@/utils/toast.utils';

export const useSendOtp = () =>
  useMutation<SendOtpResponse, Error, SendOtpRequest>({
    mutationFn: (payload) => authService.sendOtp(payload),
    onSuccess: () => {
      notifySuccess('Verification code sent');
    },
    onError: (err) => {
      notifyError(err);
    },
  });
