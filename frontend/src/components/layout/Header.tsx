import { Button } from '@/components/common/Button';

interface HeaderProps {
  userName: string;
  roleLabel: string;
  containerClassName: string;
  isLoggingOut: boolean;
  onLogout: () => void;
}

export const Header = ({ userName, roleLabel, containerClassName, isLoggingOut, onLogout }: HeaderProps) => (
  <header className="bg-navy-900 text-white">
    <div className={`mx-auto flex h-14 items-center justify-between gap-4 px-4 sm:px-6 ${containerClassName}`}>
      <span className="truncate text-base font-semibold">Business Onboarding Portal</span>
      <div className="flex items-center gap-4">
        <div className="hidden text-right leading-tight sm:block">
          <p className="text-sm font-medium">{userName}</p>
          <p className="text-xs text-white/70">{roleLabel}</p>
        </div>
        <Button variant="inverse" isLoading={isLoggingOut} loadingText="Signing out…" onClick={onLogout}>
          Sign out
        </Button>
      </div>
    </div>
  </header>
);
