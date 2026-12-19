import { Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { useLogout } from '@/hooks/authentication/useLogout';
import { useAuth } from '@/hooks/useAuth';

export const MainLayout = () => {
  const { user } = useAuth();
  const { mutate: logout, isPending } = useLogout();

  return (
    <div className="min-h-screen">
      <Header
        userName={user?.name ?? ''}
        roleLabel={user?.role ?? ''}
        isLoggingOut={isPending}
        onLogout={() => logout()}
      />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};
