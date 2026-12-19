import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AUTH_SUBMIT_CLASSES } from '@/components/authentication/auth_form.constants';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { useServerFieldErrors } from '@/hooks/useServerFieldErrors';
import { sendOtpSchema, type SendOtpFormValues } from '@/schemas/authentication/send_otp.schema';

const SEND_OTP_FIELDS = ['email'] as const;

interface SendOtpFormProps {
  defaultEmail: string;
  isPending: boolean;
  serverError?: Error | null;
  onSubmit: (values: SendOtpFormValues) => void;
}

export const SendOtpForm = ({ defaultEmail, isPending, serverError, onSubmit }: SendOtpFormProps) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SendOtpFormValues>({
    resolver: zodResolver(sendOtpSchema),
    defaultValues: { email: defaultEmail },
  });

  useServerFieldErrors(serverError, setError, SEND_OTP_FIELDS);

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input
        label="Business email address"
        type="email"
        autoComplete="email"
        required
        helperText="We will send a verification code to this address."
        error={errors.email?.message}
        {...register('email')}
      />
      <Button type="submit" isLoading={isPending} loadingText="Sending…" className={AUTH_SUBMIT_CLASSES}>
        Send verification code
      </Button>
    </form>
  );
};
