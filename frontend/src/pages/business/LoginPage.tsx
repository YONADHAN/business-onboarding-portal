import { LoginForm } from '@/components/authentication/LoginForm';
import { AuthCard } from '@/components/common/AuthCard';
import { TextLink } from '@/components/common/TextLink';
import { useLogin } from '@/hooks/authentication/useLogin';
import { PATHS } from '@/routes/paths';
import { Role } from '@/types/auth';

const LoginPage = () => {
  const { mutate: login, isPending, error } = useLogin();

  return (
    <AuthCard
      title="Sign in to your account"
      subtitle="Continue your business onboarding application."
      footer={
        <div className="flex flex-col gap-2">
          <span>
            Don't have an account? <TextLink to={PATHS.REGISTER}>Create an account</TextLink>
          </span>
          <span>
            Are you a reviewer? <TextLink to={PATHS.REVIEWER_LOGIN}>Reviewer sign in</TextLink>
          </span>
        </div>
      }
    >
      <LoginForm
        isPending={isPending}
        serverError={error}
        onSubmit={(values) => login({ ...values, role: Role.BUSINESS })}
      />
    </AuthCard>
  );
};

export default LoginPage;
