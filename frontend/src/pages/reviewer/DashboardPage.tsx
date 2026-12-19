import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { PageCard } from '@/components/common/PageCard';
import { QueryState } from '@/components/common/QueryState';
import { ReviewerApplicationsTable } from '@/components/reviewer/ReviewerApplicationsTable';
import { useReviewerApplications } from '@/hooks/reviewer/useReviewerApplications';

const DashboardPage = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useReviewerApplications(page);
  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  return (
    <PageCard title="Reviewer dashboard" subtitle="Submitted applications with the AI agent's recommendation.">
      {!data ? (
        <QueryState isLoading={isLoading} error={error} />
      ) : (
        <div className="flex flex-col gap-4">
          <ReviewerApplicationsTable items={data.items} />
          {totalPages > 1 && (
            <div className="flex items-center justify-end gap-3 text-sm">
              <Button variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                Previous
              </Button>
              <span className="text-slate-600">
                Page {page} of {totalPages}
              </span>
              <Button variant="secondary" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
                Next
              </Button>
            </div>
          )}
        </div>
      )}
    </PageCard>
  );
};

export default DashboardPage;
