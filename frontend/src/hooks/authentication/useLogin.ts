import { useMutation } from '@tanstack/react-query';
import type { LoginRequest } from '@/contracts/authentication/auth.request';
import type { LoginResponse } from '@/contracts/authentication/auth.response';
import { useAppDispatch } from '@/hooks/redux_hooks';
import { authService } from '@/services/auth.service';
import { setUser } from '@/store/slices/auth_slice';
import { notifyError, notifySuccess } from '@/utils/toast.utils';

export const useLogin = () => {
  const dispatch = useAppDispatch();

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: (payload) => authService.login(payload),
    onSuccess: (res) => {
      dispatch(setUser(res.data));
      notifySuccess('Signed in');
    },
    onError: (err) => {
      notifyError(err);
    },
  });
};
