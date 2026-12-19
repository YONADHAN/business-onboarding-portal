import type { ReactNode } from 'react';

interface PageCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const PageCard = ({ title, subtitle, children }: PageCardProps) => (
  <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
    <h1 className="text-xl font-semibold">{title}</h1>
    {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
    <div className="mt-6">{children}</div>
  </section>
);
