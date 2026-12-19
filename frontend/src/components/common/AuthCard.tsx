import type { ReactNode } from 'react';

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export const AuthCard = ({ title, subtitle, children, footer }: AuthCardProps) => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-page px-4 py-12">
    <p className="mb-6 text-base font-semibold text-navy-900">Business Onboarding Portal</p>
    <div className="w-full max-w-[400px] rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
      <h1 className="text-xl">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-ink-secondary">{subtitle}</p>}
      <div className="mt-6">{children}</div>
      {footer && <div className="mt-6 border-t border-divider pt-4 text-sm text-ink-secondary">{footer}</div>}
    </div>
    <p className="mt-8 text-xs text-ink-muted">© 2026 Business Onboarding Portal</p>
  </div>
);
