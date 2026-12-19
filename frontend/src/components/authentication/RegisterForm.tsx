import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AUTH_SUBMIT_CLASSES } from '@/components/authentication/auth_form.constants';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { useServerFieldErrors } from '@/hooks/useServerFieldErrors';
import { registerSchema, type RegisterFormValues } from '@/schemas/authentication/register.schema';

const REGISTER_FIELDS = ['name', 'password', 'confirmPassword'] as const;

interface RegisterFormProps {
  email: string;
  isPending: boolean;
  serverError?: Error | null;
  onSubmit: (values: RegisterFormValues) => void;
}

export const RegisterForm = ({ email, isPending, serverError, onSubmit }: RegisterFormProps) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  useServerFieldErrors(serverError, setError, REGISTER_FIELDS);

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input label="Email address" name="verified-email" value={email} disabled readOnly />
      <Input label="Full name" autoComplete="name" required error={errors.name?.message} {...register('name')} />
      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        required
        error={errors.password?.message}
        {...register('password')}
      />
      <Input
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        required
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      <Button type="submit" isLoading={isPending} loadingText="Creating account…" className={AUTH_SUBMIT_CLASSES}>
        Create account
      </Button>
    </form>
  );
};
