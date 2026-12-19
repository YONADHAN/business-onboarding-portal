import type { ComponentProps } from 'react';
import { getButtonClasses, type ButtonVariant } from '@/components/common/button.styles';
import { Spinner } from '@/components/common/Spinner';

interface ButtonProps extends ComponentProps<'button'> {
  isLoading?: boolean;
  loadingText?: string;
  variant?: ButtonVariant;
}

export const Button = ({
  isLoading = false,
  loadingText = 'Saving…',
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
    aria-busy={isLoading}
    className={getButtonClasses(variant, className)}
    {...props}
  >
    {isLoading ? (
      <>
        <Spinner />
        {loadingText}
      </>
    ) : (
      children
    )}
  </button>
);
