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
      title="Reviewer login"
      subtitle="Sign in to review business applications"
      footer={
        <Link to={PATHS.LOGIN} className="text-slate-500 hover:underline">
          Business login
        </Link>
      }
    >
      <LoginForm isPending={isPending} onSubmit={(values) => login({ ...values, role: Role.REVIEWER })} />
    </AuthCard>
  );
};

export default LoginPage;
