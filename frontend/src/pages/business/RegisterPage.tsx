import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OtpStep } from '@/components/authentication/OtpStep';
import { RegisterForm } from '@/components/authentication/RegisterForm';
import { SendOtpForm } from '@/components/authentication/SendOtpForm';
import { AuthCard } from '@/components/common/AuthCard';
import { TextLink } from '@/components/common/TextLink';
import { useRegister } from '@/hooks/authentication/useRegister';
import { useSendOtp } from '@/hooks/authentication/useSendOtp';
import { useVerifyOtp } from '@/hooks/authentication/useVerifyOtp';
import { PATHS } from '@/routes/paths';

type RegisterStep = 'email' | 'otp' | 'details';

const STEP_SUBTITLES: Record<RegisterStep, string> = {
  email: 'Step 1 of 3 · Verify your email address',
  otp: 'Step 2 of 3 · Enter the verification code',
  details: 'Step 3 of 3 · Set up your account',
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<RegisterStep>('email');
  const [email, setEmail] = useState('');

  const sendOtp = useSendOtp();
  const verifyOtp = useVerifyOtp();
  const registerUser = useRegister();

  return (
    <AuthCard
      title="Create your business account"
      subtitle={STEP_SUBTITLES[step]}
      footer={
        <span>
          Already have an account? <TextLink to={PATHS.LOGIN}>Sign in</TextLink>
        </span>
      }
    >
      {step === 'email' && (
        <SendOtpForm
          defaultEmail={email}
          isPending={sendOtp.isPending}
          serverError={sendOtp.error}
          onSubmit={(values) =>
            sendOtp.mutate(values, {
              onSuccess: () => {
                setEmail(values.email);
                setStep('otp');
              },
            })
          }
        />
      )}

      {step === 'otp' && (
        <OtpStep
          email={email}
          isPending={verifyOtp.isPending}
          isResending={sendOtp.isPending}
          serverError={verifyOtp.error}
          onSubmit={(values) => verifyOtp.mutate({ email, otp: values.otp }, { onSuccess: () => setStep('details') })}
          onResend={() => sendOtp.mutate({ email })}
          onChangeEmail={() => setStep('email')}
        />
      )}

      {step === 'details' && (
        <RegisterForm
          email={email}
          isPending={registerUser.isPending}
          serverError={registerUser.error}
          onSubmit={(values) =>
            registerUser.mutate({ ...values, email }, { onSuccess: () => navigate(PATHS.LOGIN, { replace: true }) })
          }
        />
      )}
    </AuthCard>
  );
};

export default RegisterPage;
