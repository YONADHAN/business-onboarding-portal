import { Button } from '@/components/common/Button';

interface HeaderProps {
  userName: string;
  roleLabel: string;
  isLoggingOut: boolean;
  onLogout: () => void;
}

export const Header = ({ userName, roleLabel, isLoggingOut, onLogout }: HeaderProps) => (
  <header className="border-b border-slate-200 bg-white">
    <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <span className="font-semibold text-indigo-600">Business Onboarding Portal</span>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium">{userName}</p>
          <p className="text-xs capitalize text-slate-500">{roleLabel}</p>
        </div>
        <Button variant="secondary" isLoading={isLoggingOut} onClick={onLogout}>
          Logout
        </Button>
      </div>
    </div>
  </header>
);
