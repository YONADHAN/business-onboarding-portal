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
      title="Reviewer sign in"
      subtitle="Review and decide on business applications."
      footer={
        <span>
          Business user? <TextLink to={PATHS.LOGIN}>Sign in here</TextLink>
        </span>
      }
    >
      <LoginForm
        isPending={isPending}
        serverError={error}
        onSubmit={(values) => login({ ...values, role: Role.REVIEWER })}
      />
    </AuthCard>
  );
};

export default LoginPage;
