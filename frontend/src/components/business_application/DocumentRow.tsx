import type { ReactNode } from 'react';

interface DocumentRowProps {
  typeLabel: string;
  fileName: string;
  meta?: string;
  actions?: ReactNode;
}

export const DocumentRow = ({ typeLabel, fileName, meta, actions }: DocumentRowProps) => (
  <div className="flex flex-wrap items-center gap-3 rounded-control border border-border bg-surface px-3 py-2.5">
    <span className="flex h-8 w-10 shrink-0 items-center justify-center rounded-control bg-navy-50 text-xs font-semibold text-navy-700">
      {typeLabel}
    </span>
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-medium text-ink">{fileName}</p>
      {meta && <p className="text-xs text-ink-secondary">{meta}</p>}
    </div>
    {actions && <div className="flex items-center gap-1">{actions}</div>}
  </div>
);
