import { Link, useParams } from 'react-router-dom';
import { ApplicationDocument } from '@/components/business_application/ApplicationSummary';
import { StatusBadge } from '@/components/business_application/StatusBadge';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { DefinitionList } from '@/components/common/DefinitionList';
import { LoadingState } from '@/components/common/LoadingState';
import { PageHeader } from '@/components/common/PageHeader';
import { QueryState } from '@/components/common/QueryState';
import { AiReviewPanel } from '@/components/reviewer/AiReviewPanel';
import { DecisionPanel } from '@/components/reviewer/DecisionPanel';
import { DecisionSummary } from '@/components/reviewer/DecisionSummary';
import { useDecideApplication } from '@/hooks/reviewer/useDecideApplication';
import { useRetryAiReview } from '@/hooks/reviewer/useRetryAiReview';
import { useReviewerApplication } from '@/hooks/reviewer/useReviewerApplication';
import { PATHS } from '@/routes/paths';
import { getApplicationDetailItems } from '@/utils/business_application.utils';
import { canDecide, canRetryAiReview, isAiReviewPending } from '@/utils/reviewer.utils';

const BackLink = () => (
  <Link
    to={PATHS.REVIEWER_DASHBOARD}
    className="mb-4 inline-block text-sm font-medium text-navy-700 hover:text-navy-900 hover:underline"
  >
    ← All applications
  </Link>
);

const ApplicationDetailPage = () => {
  const { id = '' } = useParams();
  const { data: application, isLoading, error } = useReviewerApplication(id);
  const retryAiReview = useRetryAiReview();
  const decideApplication = useDecideApplication();

  if (!application) {
    return (
      <>
        <BackLink />
        <PageHeader title="Application" />
        <Card>
          <QueryState isLoading={isLoading} error={error} />
        </Card>
      </>
    );
  }

  const isPending = isAiReviewPending(application.status);

  return (
    <>
      <BackLink />
      <PageHeader
        title={application.businessName}
        description={`Application no. ${application.applicationUUID}`}
        aside={<StatusBadge status={application.status} />}
      />

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-6 lg:col-span-3">
          <Card title="Business details">
            <DefinitionList items={getApplicationDetailItems(application)} />
          </Card>
          <Card title="Registration document">
            <ApplicationDocument application={application} />
          </Card>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card title="AI assessment">
            <div className="flex flex-col gap-5">
              {isPending ? (
                <LoadingState label="AI review in progress. This page refreshes automatically." />
              ) : application.aiReview ? (
                <AiReviewPanel review={application.aiReview} />
              ) : (
                <p className="text-sm text-ink-secondary">No AI assessment is available yet.</p>
              )}

              {canRetryAiReview(application.status) && (
                <div className="flex justify-end">
                  <Button
                    variant="secondary"
                    isLoading={retryAiReview.isPending}
                    loadingText="Restarting…"
                    onClick={() => retryAiReview.mutate(application.applicationUUID)}
                  >
                    Retry AI review
                  </Button>
                </div>
              )}

              <p className="border-t border-divider pt-4 text-xs text-ink-muted">
                AI assessment is advisory. The final decision is made by the reviewer.
              </p>
            </div>
          </Card>

          {application.decision ? (
            <Card title="Decision">
              <DecisionSummary
                decision={application.decision}
                decidedByName={application.decidedByName}
                decidedAt={application.decidedAt}
                note={application.decisionNote}
              />
            </Card>
          ) : (
            canDecide(application.status) && (
              <Card title="Decision" description="Approve or reject this application.">
                <DecisionPanel
                  isPending={decideApplication.isPending}
                  serverError={decideApplication.error}
                  onDecide={(values) =>
                    decideApplication.mutate({
                      id: application.applicationUUID,
                      payload: {
                        decision: values.decision,
                        ...(values.note.length > 0 ? { note: values.note } : {}),
                      },
                    })
                  }
                />
              </Card>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default ApplicationDetailPage;
