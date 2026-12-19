import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import {
  OTP_LENGTH,
  verifyOtpSchema,
  type VerifyOtpFormValues,
} from '@/schemas/authentication/verify_otp.schema';

interface OtpStepProps {
  email: string;
  isPending: boolean;
  isResending: boolean;
  onSubmit: (values: VerifyOtpFormValues) => void;
  onResend: () => void;
  onChangeEmail: () => void;
}

export const OtpStep = ({ email, isPending, isResending, onSubmit, onResend, onChangeEmail }: OtpStepProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyOtpFormValues>({ resolver: zodResolver(verifyOtpSchema) });

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <p className="text-sm text-slate-600">
        Enter the {OTP_LENGTH}-digit code sent to <span className="font-medium">{email}</span>
      </p>
      <Input
        label="OTP"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={OTP_LENGTH}
        className="tracking-[0.5em]"
        error={errors.otp?.message}
        {...register('otp')}
      />
      <Button type="submit" isLoading={isPending}>
        Verify OTP
      </Button>
      <div className="flex justify-between text-sm">
        <Button variant="link" onClick={onChangeEmail}>
          Change email
        </Button>
        <Button variant="link" isLoading={isResending} onClick={onResend}>
          Resend OTP
        </Button>
      </div>
    </form>
  );
};
