import { Alert } from '@/components/common/Alert';
import { LoadingState } from '@/components/common/LoadingState';
import { getErrorMessage } from '@/utils/error.utils';

interface QueryStateProps {
  isLoading: boolean;
  error: Error | null;
}

export const QueryState = ({ isLoading, error }: QueryStateProps) => {
  if (isLoading) {
    return <LoadingState />;
  }
  if (error) {
    return (
      <Alert tone="danger" title="Unable to load this page">
        {getErrorMessage(error)}
      </Alert>
    );
  }
  return null;
};
