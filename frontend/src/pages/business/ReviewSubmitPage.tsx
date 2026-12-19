import { Navigate, useNavigate } from 'react-router-dom';
import { ApplicationSummary } from '@/components/business_application/ApplicationSummary';
import { Button } from '@/components/common/Button';
import { PageCard } from '@/components/common/PageCard';
import { QueryState } from '@/components/common/QueryState';
import { useMyApplication } from '@/hooks/business_application/useMyApplication';
import { useSubmitApplication } from '@/hooks/business_application/useSubmitApplication';
import { PATHS } from '@/routes/paths';
import { isDraftApplication } from '@/utils/business_application.utils';

const ReviewSubmitPage = () => {
  const navigate = useNavigate();
  const { data: application, isLoading, error } = useMyApplication();
  const submitApplication = useSubmitApplication();

  if (isLoading || error || application === undefined) {
    return (
      <PageCard title="Review & submit">
        <QueryState isLoading={isLoading} error={error} />
      </PageCard>
    );
  }

  if (application === null || !isDraftApplication(application)) {
    return <Navigate to={PATHS.BUSINESS_APPLICATION} replace />;
  }

  return (
    <PageCard title="Review & submit" subtitle="Check your details. You cannot edit the application after submitting.">
      <ApplicationSummary application={application} />
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Button
          variant="secondary"
          className="w-full"
          disabled={submitApplication.isPending}
          onClick={() => navigate(PATHS.BUSINESS_APPLICATION)}
        >
          Back to edit
        </Button>
        <Button
          isLoading={submitApplication.isPending}
          disabled={!application.document}
          onClick={() =>
            submitApplication.mutate(application.applicationUUID, {
              onSuccess: () => navigate(PATHS.BUSINESS_APPLICATION_SUBMITTED, { replace: true }),
            })
          }
        >
          Submit
        </Button>
      </div>
    </PageCard>
  );
};

export default ReviewSubmitPage;
