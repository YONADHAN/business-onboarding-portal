import type { ReactNode } from 'react';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

const TONE_CLASSES: Record<AlertTone, string> = {
  info: 'border-navy-700/25 bg-info-bg text-info',
  success: 'border-success/25 bg-success-bg text-success',
  warning: 'border-warning/25 bg-warning-bg text-warning',
  danger: 'border-danger/25 bg-danger-bg text-danger',
};

interface AlertProps {
  tone: AlertTone;
  title: string;
  children?: ReactNode;
}

export const Alert = ({ tone, title, children }: AlertProps) => (
  <div role={tone === 'danger' ? 'alert' : 'status'} className={`rounded-card border px-4 py-3 text-sm ${TONE_CLASSES[tone]}`}>
    <p className="font-medium">{title}</p>
    {children && <div className="mt-1 text-ink">{children}</div>}
  </div>
);
