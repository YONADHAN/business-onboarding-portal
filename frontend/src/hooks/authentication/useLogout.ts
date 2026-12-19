import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { LogoutResponse } from '@/contracts/authentication/auth.response';
import { useAppDispatch } from '@/hooks/redux_hooks';
import { authService } from '@/services/auth.service';
import { clearUser } from '@/store/slices/auth_slice';
import { notifyError, notifySuccess } from '@/utils/toast.utils';

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation<LogoutResponse, Error, void>({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      notifySuccess('Signed out');
    },
    onError: (err) => {
      notifyError(err);
    },
    onSettled: () => {
      dispatch(clearUser());
      queryClient.clear();
    },
  });
};
