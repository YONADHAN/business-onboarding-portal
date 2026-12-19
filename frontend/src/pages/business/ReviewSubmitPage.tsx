import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ApplicationProgress } from '@/components/business_application/ApplicationProgress';
import { ApplicationSummary } from '@/components/business_application/ApplicationSummary';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Checkbox } from '@/components/common/Checkbox';
import { PageHeader } from '@/components/common/PageHeader';
import { QueryState } from '@/components/common/QueryState';
import { useMyApplication } from '@/hooks/business_application/useMyApplication';
import { useSubmitApplication } from '@/hooks/business_application/useSubmitApplication';
import { PATHS } from '@/routes/paths';
import { getApplicationStepIndex, isDraftApplication } from '@/utils/business_application.utils';

const PAGE_TITLE = 'Review and submit';

const ReviewSubmitPage = () => {
  const navigate = useNavigate();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const { data: application, isLoading, error } = useMyApplication();
  const submitApplication = useSubmitApplication();

  if (isLoading || error || application === undefined) {
    return (
      <>
        <PageHeader title={PAGE_TITLE} />
        <Card>
          <QueryState isLoading={isLoading} error={error} />
        </Card>
      </>
    );
  }

  if (application === null || !isDraftApplication(application)) {
    return <Navigate to={PATHS.BUSINESS_APPLICATION} replace />;
  }

  return (
    <>
      <PageHeader
        title={PAGE_TITLE}
        description="Check your details carefully. You cannot edit the application after you submit it."
      />
      <ApplicationProgress currentStep={getApplicationStepIndex(application.status)} />
      <Card>
        <div className="flex flex-col gap-6">
          <ApplicationSummary application={application} />

          <div className="border-t border-divider pt-6">
            <Checkbox
              id="confirm-accuracy"
              label="I confirm the information provided is accurate"
              checked={isConfirmed}
              disabled={submitApplication.isPending}
              onChange={(event) => setIsConfirmed(event.target.checked)}
            />
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-divider pt-6 sm:flex-row sm:justify-end">
            <Button
              variant="secondary"
              disabled={submitApplication.isPending}
              onClick={() => navigate(PATHS.BUSINESS_APPLICATION)}
            >
              Back to edit
            </Button>
            <Button
              isLoading={submitApplication.isPending}
              loadingText="Submitting…"
              disabled={!application.document || !isConfirmed}
              onClick={() =>
                submitApplication.mutate(application.applicationUUID, {
                  onSuccess: () => navigate(PATHS.BUSINESS_APPLICATION_SUBMITTED, { replace: true }),
                })
              }
            >
              Submit application
            </Button>
          </div>
        </div>
      </Card>
    </>
  );
};

export default ReviewSubmitPage;
