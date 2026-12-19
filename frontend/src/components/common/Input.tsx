import { useState, type ComponentProps } from 'react';
import { FieldLabel } from '@/components/common/FieldLabel';
import { getFieldClasses } from '@/components/common/field.styles';
import { FormError } from '@/components/common/FormError';

interface InputProps extends ComponentProps<'input'> {
  label: string;
  error?: string;
  helperText?: string;
}

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5" aria-hidden="true">
    <path d="M10.7 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2.6 3.6" />
    <path d="M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    <path d="m3 3 18 18" />
  </svg>
);

export const Input = ({ label, error, helperText, id, name, required, type, className = '', ...props }: InputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const inputId = id ?? name;
  const messageId = inputId ? `${inputId}-message` : undefined;
  const isPasswordField = type === 'password';
  const inputType = isPasswordField && isPasswordVisible ? 'text' : type;

  return (
    <div className="flex flex-col gap-1.5">
      <FieldLabel htmlFor={inputId} required={required}>
        {label}
      </FieldLabel>
      <div className="relative">
        <input
          id={inputId}
          name={name}
          type={inputType}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? messageId : undefined}
          className={getFieldClasses(Boolean(error), `h-10 ${isPasswordField ? 'pr-10' : ''} ${className}`)}
          {...props}
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            aria-pressed={isPasswordVisible}
            aria-controls={inputId}
            disabled={props.disabled}
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-control text-ink-muted transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>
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
