import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { sendOtpSchema, type SendOtpFormValues } from '@/schemas/authentication/send_otp.schema';

interface SendOtpFormProps {
  defaultEmail: string;
  isPending: boolean;
  onSubmit: (values: SendOtpFormValues) => void;
}

export const SendOtpForm = ({ defaultEmail, isPending, onSubmit }: SendOtpFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SendOtpFormValues>({
    resolver: zodResolver(sendOtpSchema),
    defaultValues: { email: defaultEmail },
  });

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Button type="submit" isLoading={isPending}>
        Send OTP
      </Button>
    </form>
  );
};
