import type { ComponentProps } from 'react';
import { FieldLabel } from '@/components/common/FieldLabel';
import { getFieldClasses } from '@/components/common/field.styles';
import { FormError } from '@/components/common/FormError';

interface TextareaProps extends ComponentProps<'textarea'> {
  label: string;
  error?: string;
  helperText?: string;
}

export const Textarea = ({ label, error, helperText, id, name, required, className = '', ...props }: TextareaProps) => {
  const textareaId = id ?? name;
  const messageId = textareaId ? `${textareaId}-message` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <FieldLabel htmlFor={textareaId} required={required}>
        {label}
      </FieldLabel>
      <textarea
        id={textareaId}
        name={name}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? messageId : undefined}
        className={getFieldClasses(Boolean(error), `min-h-24 py-2 ${className}`)}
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
