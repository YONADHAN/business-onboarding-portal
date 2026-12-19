import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { SendOtpRequest } from '@/contracts/authentication/auth.request';
import type { SendOtpResponse } from '@/contracts/authentication/auth.response';
import { authService } from '@/services/auth.service';

export const useSendOtp = () =>
  useMutation<SendOtpResponse, Error, SendOtpRequest>({
    mutationFn: (payload) => authService.sendOtp(payload),
    onSuccess: (res) => {
      toast.success(res.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
