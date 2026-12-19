import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { VerifyOtpRequest } from '@/contracts/authentication/auth.request';
import type { VerifyOtpResponse } from '@/contracts/authentication/auth.response';
import { authService } from '@/services/auth.service';

export const useVerifyOtp = () =>
  useMutation<VerifyOtpResponse, Error, VerifyOtpRequest>({
    mutationFn: (payload) => authService.verifyOtp(payload),
    onSuccess: (res) => {
      toast.success(res.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
