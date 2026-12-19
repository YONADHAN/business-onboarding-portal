import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { LogoutResponse } from '@/contracts/authentication/auth.response';
import { useAppDispatch } from '@/hooks/redux_hooks';
import { authService } from '@/services/auth.service';
import { clearUser } from '@/store/slices/auth_slice';

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation<LogoutResponse, Error, void>({
    mutationFn: () => authService.logout(),
    onSuccess: (res) => {
      toast.success(res.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
    onSettled: () => {
      dispatch(clearUser());
      queryClient.clear();
    },
  });
};
