import { useAppSelector } from '@/hooks/redux_hooks';

export const useAuth = () => {
  const user = useAppSelector((state) => state.auth.user);

  return {
    user,
    role: user?.role ?? null,
    isAuthenticated: user !== null,
  };
};
