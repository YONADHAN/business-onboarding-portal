const BASE_FIELD_CLASSES =
  'w-full rounded-control border bg-surface px-3 text-sm text-ink placeholder:text-ink-muted outline-none transition-colors focus:ring-3 disabled:cursor-not-allowed disabled:bg-page disabled:text-ink-secondary';

export const getFieldClasses = (hasError: boolean, className = ''): string =>
  `${BASE_FIELD_CLASSES} ${
    hasError ? 'border-danger focus:border-danger focus:ring-danger/15' : 'border-border focus:border-navy-700 focus:ring-navy-700/15'
  } ${className}`.trim();
