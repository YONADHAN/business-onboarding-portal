import type { ReactNode } from 'react';

interface CardSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export const CardSection = ({ title, description, children }: CardSectionProps) => (
  <section className="border-t border-divider pt-6 first:border-t-0 first:pt-0">
    <h2 className="text-base">{title}</h2>
    {description && <p className="mt-0.5 text-sm text-ink-secondary">{description}</p>}
    <div className="mt-4">{children}</div>
  </section>
);
