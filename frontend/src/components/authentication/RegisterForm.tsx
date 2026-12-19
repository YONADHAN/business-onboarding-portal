import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { registerSchema, type RegisterFormValues } from '@/schemas/authentication/register.schema';

interface RegisterFormProps {
  email: string;
  isPending: boolean;
  onSubmit: (values: RegisterFormValues) => void;
}

export const RegisterForm = ({ email, isPending, onSubmit }: RegisterFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input label="Email" name="verified-email" value={email} disabled readOnly />
      <Input label="Full name" autoComplete="name" error={errors.name?.message} {...register('name')} />
      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <Input
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      <Button type="submit" isLoading={isPending}>
        Create account
      </Button>
    </form>
  );
};
