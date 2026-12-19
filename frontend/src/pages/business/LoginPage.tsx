import { Link } from 'react-router-dom';
import { LoginForm } from '@/components/authentication/LoginForm';
import { AuthCard } from '@/components/common/AuthCard';
import { useLogin } from '@/hooks/authentication/useLogin';
import { PATHS } from '@/routes/paths';
import { Role } from '@/types/auth';

const LoginPage = () => {
  const { mutate: login, isPending } = useLogin();

  return (
    <AuthCard
      title="Business login"
      subtitle="Sign in to continue your onboarding application"
      footer={
        <div className="flex flex-col gap-2">
          <span>
            New here?{' '}
            <Link to={PATHS.REGISTER} className="text-indigo-600 hover:underline">
              Create an account
            </Link>
          </span>
          <Link to={PATHS.REVIEWER_LOGIN} className="text-slate-500 hover:underline">
            Reviewer login
          </Link>
        </div>
      }
    >
      <LoginForm isPending={isPending} onSubmit={(values) => login({ ...values, role: Role.BUSINESS })} />
    </AuthCard>
  );
};

export default LoginPage;
