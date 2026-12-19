import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { useLogout } from '@/hooks/authentication/useLogout';
import { useAuth } from '@/hooks/useAuth';
import { Role } from '@/types/auth';
import { ROLE_LABELS } from '@/utils/label.utils';

const CONTAINER_CLASSES: Record<Role, string> = {
  [Role.BUSINESS]: 'max-w-[960px]',
  [Role.REVIEWER]: 'max-w-[1200px]',
};

export const MainLayout = () => {
  const { user } = useAuth();
  const { mutate: logout, isPending } = useLogout();
  const containerClassName = CONTAINER_CLASSES[user?.role ?? Role.BUSINESS];

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <Header
        userName={user?.name ?? ''}
        roleLabel={user ? ROLE_LABELS[user.role] : ''}
        containerClassName={containerClassName}
        isLoggingOut={isPending}
        onLogout={() => logout()}
      />
      <main className={`mx-auto w-full flex-1 px-4 py-8 sm:px-6 ${containerClassName}`}>
        <Outlet />
      </main>
      <Footer containerClassName={containerClassName} />
    </div>
  );
};
