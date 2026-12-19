export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'inverse';

const BASE_CLASSES =
  'inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-control px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-navy-700/25 disabled:cursor-not-allowed disabled:opacity-50';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-navy-900 text-white hover:bg-navy-800 disabled:hover:bg-navy-900',
  secondary: 'border border-navy-900 bg-surface text-navy-900 hover:bg-navy-50 disabled:hover:bg-surface',
  danger: 'bg-danger text-white hover:bg-danger-hover disabled:hover:bg-danger',
  ghost: 'px-2 text-navy-700 hover:bg-navy-50 hover:text-navy-900 disabled:hover:bg-transparent',
  inverse: 'h-8 border border-white/60 px-3 text-white hover:bg-white/10',
};

export const getButtonClasses = (variant: ButtonVariant, className = ''): string =>
  `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();
