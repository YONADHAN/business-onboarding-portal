import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export const Card = ({ title, description, actions, children, className = '', bodyClassName = 'p-6' }: CardProps) => (
  <section className={`rounded-card border border-border bg-surface shadow-card ${className}`}>
    {title && (
      <header className="flex items-start justify-between gap-4 border-b border-divider px-6 py-4">
        <div>
          <h2 className="text-base">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-ink-secondary">{description}</p>}
        </div>
        {actions}
      </header>
    )}
    <div className={bodyClassName}>{children}</div>
  </section>
);
