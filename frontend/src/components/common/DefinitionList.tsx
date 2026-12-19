import type { ReactNode } from 'react';

export interface DefinitionItem {
  label: string;
  value: ReactNode;
}

interface DefinitionListProps {
  items: DefinitionItem[];
}

export const DefinitionList = ({ items }: DefinitionListProps) => (
  <dl className="divide-y divide-divider">
    {items.map((item) => (
      <div key={item.label} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[200px_1fr] sm:gap-4">
        <dt className="text-sm text-ink-secondary">{item.label}</dt>
        <dd className="text-sm break-words text-ink">{item.value}</dd>
      </div>
    ))}
  </dl>
);
