import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AUTH_SUBMIT_CLASSES } from '@/components/authentication/auth_form.constants';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { useServerFieldErrors } from '@/hooks/useServerFieldErrors';
import {
  OTP_LENGTH,
  verifyOtpSchema,
  type VerifyOtpFormValues,
} from '@/schemas/authentication/verify_otp.schema';

const OTP_FIELDS = ['otp'] as const;

interface OtpStepProps {
  email: string;
  isPending: boolean;
  isResending: boolean;
  serverError?: Error | null;
  onSubmit: (values: VerifyOtpFormValues) => void;
  onResend: () => void;
  onChangeEmail: () => void;
}

export const OtpStep = ({
  email,
  isPending,
  isResending,
  serverError,
  onSubmit,
  onResend,
  onChangeEmail,
}: OtpStepProps) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<VerifyOtpFormValues>({ resolver: zodResolver(verifyOtpSchema) });

  useServerFieldErrors(serverError, setError, OTP_FIELDS);

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <p className="text-sm text-ink-secondary">
        Enter the {OTP_LENGTH}-digit code sent to <span className="font-medium text-ink">{email}</span>.
      </p>
      <Input
        label="Verification code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={OTP_LENGTH}
        required
        className="text-center text-base font-medium tracking-[0.5em]"
        error={errors.otp?.message}
        {...register('otp')}
      />
      <Button type="submit" isLoading={isPending} loadingText="Verifying…" className={AUTH_SUBMIT_CLASSES}>
        Verify code
      </Button>
      <div className="flex items-center justify-between">
        <Button variant="ghost" disabled={isPending} onClick={onChangeEmail}>
          Change email
        </Button>
        <Button variant="ghost" isLoading={isResending} loadingText="Sending…" onClick={onResend}>
          Resend code
        </Button>
      </div>
    </form>
  );
};
