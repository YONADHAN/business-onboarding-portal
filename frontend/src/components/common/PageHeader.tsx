import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  aside?: ReactNode;
}

export const PageHeader = ({ title, description, aside }: PageHeaderProps) => (
  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div className="min-w-0">
      <h1 className="text-xl">{title}</h1>
      {description && <p className="mt-1 text-sm text-ink-secondary">{description}</p>}
    </div>
    {aside && <div className="shrink-0">{aside}</div>}
  </div>
);
