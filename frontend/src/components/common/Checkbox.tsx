import type { ComponentProps } from 'react';

interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: string;
}

export const Checkbox = ({ label, id, className = '', ...props }: CheckboxProps) => (
  <label htmlFor={id} className={`flex cursor-pointer items-start gap-2.5 text-sm text-ink ${className}`}>
    <input id={id} type="checkbox" className="mt-0.5 size-4 shrink-0 cursor-pointer accent-navy-900" {...props} />
    <span>{label}</span>
  </label>
);
