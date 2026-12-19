import { Spinner } from '@/components/common/Spinner';

interface LoadingStateProps {
  label?: string;
}

export const LoadingState = ({ label = 'Loading…' }: LoadingStateProps) => (
  <div role="status" className="flex items-center gap-2 py-2 text-sm text-ink-secondary">
    <Spinner className="text-navy-700" />
    {label}
  </div>
);
