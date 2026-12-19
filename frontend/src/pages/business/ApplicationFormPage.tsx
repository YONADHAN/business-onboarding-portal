import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApplicationForm } from '@/components/business_application/ApplicationForm';
import { ApplicationProgress } from '@/components/business_application/ApplicationProgress';
import { ApplicationStatusBanner } from '@/components/business_application/ApplicationStatusBanner';
import { ApplicationSummary } from '@/components/business_application/ApplicationSummary';
import { StatusBadge } from '@/components/business_application/StatusBadge';
import { Card } from '@/components/common/Card';
import { PageHeader } from '@/components/common/PageHeader';
import { QueryState } from '@/components/common/QueryState';
import type { ApplicationStatus } from '@/contracts/business_application/business_application.response';
import { useCreateApplication } from '@/hooks/business_application/useCreateApplication';
import { useMyApplication } from '@/hooks/business_application/useMyApplication';
import { useUpdateApplication } from '@/hooks/business_application/useUpdateApplication';
import { PATHS } from '@/routes/paths';
import {
  EMPTY_APPLICATION_FORM,
  getApplicationStepIndex,
  isDraftApplication,
  toApplicationFields,
  toApplicationFormValues,
} from '@/utils/business_application.utils';

const PAGE_TITLE = 'Business application';

interface ApplicationPageShellProps {
  description: string;
  status: ApplicationStatus | null;
  children: ReactNode;
}

const ApplicationPageShell = ({ description, status, children }: ApplicationPageShellProps) => (
  <>
    <PageHeader
      title={PAGE_TITLE}
      description={description}
      aside={
        status && (
          <div className="flex items-center gap-2 text-sm text-ink-secondary">
            Status <StatusBadge status={status} audience="business" />
          </div>
        )
      }
    />
    <ApplicationProgress currentStep={getApplicationStepIndex(status)} />
    {children}
  </>
);

const ApplicationFormPage = () => {
  const navigate = useNavigate();
  const { data: application, isLoading, error } = useMyApplication();
  const createApplication = useCreateApplication();
  const updateApplication = useUpdateApplication();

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

  if (application === null) {
    return (
      <ApplicationPageShell
        status={null}
        description="Provide your business details and registration certificate to start onboarding."
      >
        <ApplicationForm
          defaultValues={EMPTY_APPLICATION_FORM}
          currentDocument={null}
          requireDocument
          isSaving={createApplication.isPending}
          serverError={createApplication.error}
          onSubmit={(values) =>
            createApplication.mutate({ fields: toApplicationFields(values), document: values.document })
          }
        />
      </ApplicationPageShell>
    );
  }

  if (isDraftApplication(application)) {
    return (
      <ApplicationPageShell
        status={application.status}
        description="Your draft is saved. Review and submit it when you are ready."
      >
        <ApplicationForm
          key={application.updatedAt}
          defaultValues={toApplicationFormValues(application)}
          currentDocument={application.document}
          requireDocument={false}
          isSaving={updateApplication.isPending}
          serverError={updateApplication.error}
          onSubmit={(values) =>
            updateApplication.mutate({
              id: application.applicationUUID,
              fields: toApplicationFields(values),
              document: values.document,
            })
          }
          onReview={() => navigate(PATHS.BUSINESS_APPLICATION_REVIEW)}
        />
      </ApplicationPageShell>
    );
  }

  return (
    <ApplicationPageShell status={application.status} description="A summary of the application you submitted.">
      <div className="flex flex-col gap-6">
        <ApplicationStatusBanner application={application} />
        <Card>
          <ApplicationSummary application={application} />
        </Card>
      </div>
    </ApplicationPageShell>
  );
};

export default ApplicationFormPage;
