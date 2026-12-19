interface QueryStateProps {
  isLoading: boolean;
  error: Error | null;
}

export const QueryState = ({ isLoading, error }: QueryStateProps) => {
  if (isLoading) {
    return <p className="text-sm text-slate-500">Loading...</p>;
  }
  if (error) {
    return <p className="text-sm text-red-600">{error.message}</p>;
  }
  return null;
};
