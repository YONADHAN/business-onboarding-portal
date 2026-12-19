import { Link, useParams } from 'react-router-dom';
import { ApplicationSummary } from '@/components/business_application/ApplicationSummary';
import { Button } from '@/components/common/Button';
import { PageCard } from '@/components/common/PageCard';
import { QueryState } from '@/components/common/QueryState';
import { AiReviewPanel } from '@/components/reviewer/AiReviewPanel';
import { useRetryAiReview } from '@/hooks/reviewer/useRetryAiReview';
import { useReviewerApplication } from '@/hooks/reviewer/useReviewerApplication';
import { PATHS } from '@/routes/paths';
import { canRetryAiReview, isAiReviewPending } from '@/utils/reviewer.utils';

const ApplicationDetailPage = () => {
  const { id = '' } = useParams();
  const { data: application, isLoading, error } = useReviewerApplication(id);
  const retryAiReview = useRetryAiReview();

  return (
    <div className="flex flex-col gap-6">
      <Link to={PATHS.REVIEWER_DASHBOARD} className="text-sm text-indigo-600 hover:underline">
        Back to dashboard
      </Link>

      {!application ? (
        <PageCard title="Application">
          <QueryState isLoading={isLoading} error={error} />
        </PageCard>
      ) : (
        <>
          <PageCard title={application.businessName}>
            <ApplicationSummary application={application} />
          </PageCard>

          <PageCard title="AI review" subtitle="The AI only advises. The final decision is yours.">
            {application.aiReview && !isAiReviewPending(application.status) ? (
              <AiReviewPanel review={application.aiReview} />
            ) : (
              <p className="text-sm text-slate-500">
                {isAiReviewPending(application.status)
                  ? 'The AI review is in progress. This page refreshes automatically.'
                  : 'No AI review yet.'}
              </p>
            )}
            {canRetryAiReview(application.status) && (
              <div className="mt-6 max-w-xs">
                <Button isLoading={retryAiReview.isPending} onClick={() => retryAiReview.mutate(application.applicationUUID)}>
                  Retry AI review
                </Button>
              </div>
            )}
          </PageCard>
        </>
      )}
    </div>
  );
};

export default ApplicationDetailPage;
