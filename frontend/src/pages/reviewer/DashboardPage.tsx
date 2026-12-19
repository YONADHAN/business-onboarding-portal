import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { PageHeader } from '@/components/common/PageHeader';
import { QueryState } from '@/components/common/QueryState';
import { Pagination } from '@/components/reviewer/Pagination';
import { ReviewerApplicationsTable } from '@/components/reviewer/ReviewerApplicationsTable';
import { StatusFilter } from '@/components/reviewer/StatusFilter';
import type { ApplicationStatus } from '@/contracts/business_application/business_application.response';
import { useReviewerApplications } from '@/hooks/reviewer/useReviewerApplications';
import { parseStatusFilter } from '@/utils/reviewer.utils';

const DashboardPage = () => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<ApplicationStatus | null>(null);
  const { data, isLoading, error } = useReviewerApplications(page, status);

  return (
    <>
      <PageHeader
        title="Applications"
        description="Submitted business applications with their AI assessment."
        aside={
          <StatusFilter
            value={status}
            onChange={(value) => {
              setStatus(parseStatusFilter(value));
              setPage(1);
            }}
          />
        }
      />
      <Card bodyClassName="">
        {!data ? (
          <div className="p-6">
            <QueryState isLoading={isLoading} error={error} />
          </div>
        ) : (
          <>
            <ReviewerApplicationsTable items={data.items} />
            {data.total > 0 && (
              <Pagination page={page} limit={data.limit} total={data.total} onPageChange={setPage} />
            )}
          </>
        )}
      </Card>
    </>
  );
};

export default DashboardPage;
