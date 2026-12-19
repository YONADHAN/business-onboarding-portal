import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AUTH_SUBMIT_CLASSES } from '@/components/authentication/auth_form.constants';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { useServerFieldErrors } from '@/hooks/useServerFieldErrors';
import { loginSchema, type LoginFormValues } from '@/schemas/authentication/login.schema';

const LOGIN_FIELDS = ['email', 'password'] as const;

interface LoginFormProps {
  isPending: boolean;
  serverError?: Error | null;
  onSubmit: (values: LoginFormValues) => void;
}

export const LoginForm = ({ isPending, serverError, onSubmit }: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  useServerFieldErrors(serverError, setError, LOGIN_FIELDS);

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input
        label="Email address"
        type="email"
        autoComplete="email"
        required
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Password"
        type="password"
        autoComplete="current-password"
        required
        error={errors.password?.message}
        {...register('password')}
      />
      <Button type="submit" isLoading={isPending} loadingText="Signing in…" className={AUTH_SUBMIT_CLASSES}>
        Sign in
      </Button>
    </form>
  );
};
