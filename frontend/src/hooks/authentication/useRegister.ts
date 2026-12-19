import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { RegisterRequest } from '@/contracts/authentication/auth.request';
import type { RegisterResponse } from '@/contracts/authentication/auth.response';
import { authService } from '@/services/auth.service';

export const useRegister = () =>
  useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: (payload) => authService.register(payload),
    onSuccess: (res) => {
      toast.success(res.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
