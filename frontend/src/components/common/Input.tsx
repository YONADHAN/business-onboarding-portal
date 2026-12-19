import type { ComponentProps } from 'react';
import { FieldLabel } from '@/components/common/FieldLabel';
import { getFieldClasses } from '@/components/common/field.styles';
import { FormError } from '@/components/common/FormError';

interface InputProps extends ComponentProps<'input'> {
  label: string;
  error?: string;
  helperText?: string;
}

export const Input = ({ label, error, helperText, id, name, required, className = '', ...props }: InputProps) => {
  const inputId = id ?? name;
  const messageId = inputId ? `${inputId}-message` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <FieldLabel htmlFor={inputId} required={required}>
        {label}
      </FieldLabel>
      <input
        id={inputId}
        name={name}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? messageId : undefined}
        className={getFieldClasses(Boolean(error), `h-10 ${className}`)}
        {...props}
      />
      {error ? (
        <FormError id={messageId} message={error} />
      ) : (
        helperText && (
          <p id={messageId} className="text-xs text-ink-secondary">
            {helperText}
          </p>
        )
      )}
    </div>
  );
};
