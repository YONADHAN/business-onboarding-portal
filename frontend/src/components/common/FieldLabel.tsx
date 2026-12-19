import type { ReactNode } from 'react';

interface FieldLabelProps {
  htmlFor?: string;
  required?: boolean;
  children: ReactNode;
}

export const FieldLabel = ({ htmlFor, required = false, children }: FieldLabelProps) => (
  <label htmlFor={htmlFor} className="text-label font-medium text-ink">
    {children}
    {required && (
      <span aria-hidden="true" className="ml-0.5 text-danger-muted">
        *
      </span>
    )}
  </label>
);
