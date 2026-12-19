import type { ReactNode } from 'react';
import type { BadgeTone } from '@/utils/label.utils';

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-neutral-bg text-ink-secondary',
  info: 'bg-info-bg text-info',
  warning: 'bg-warning-bg text-warning',
  success: 'bg-success-bg text-success',
  danger: 'bg-danger-bg text-danger',
  dangerLight: 'border border-danger/30 bg-surface text-danger',
};

interface BadgeProps {
  tone: BadgeTone;
  children: ReactNode;
}

export const Badge = ({ tone, children }: BadgeProps) => (
  <span
    className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${TONE_CLASSES[tone]}`}
  >
    {children}
  </span>
);
