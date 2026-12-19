interface SpinnerProps {
  className?: string;
}

export const Spinner = ({ className = '' }: SpinnerProps) => (
  <span
    aria-hidden="true"
    className={`inline-block size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent ${className}`}
  />
);
