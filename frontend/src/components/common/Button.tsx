import type { ComponentProps } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'link';

interface ButtonProps extends ComponentProps<'button'> {
  isLoading?: boolean;
  variant?: ButtonVariant;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'w-full bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700',
  secondary: 'border border-slate-300 bg-white px-4 py-2 text-slate-700 hover:bg-slate-100',
  link: 'text-indigo-600 hover:underline',
};

export const Button = ({
  isLoading = false,
  variant = 'primary',
  disabled,
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled || isLoading}
    className={`rounded-md text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_CLASSES[variant]} ${className}`}
    {...props}
  >
    {isLoading ? 'Please wait...' : children}
  </button>
);
