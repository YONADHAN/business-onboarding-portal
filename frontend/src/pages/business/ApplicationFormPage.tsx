import { useNavigate } from 'react-router-dom';
import { ApplicationForm } from '@/components/business_application/ApplicationForm';
import { ApplicationSummary } from '@/components/business_application/ApplicationSummary';
import { PageCard } from '@/components/common/PageCard';
import { QueryState } from '@/components/common/QueryState';
import { useCreateApplication } from '@/hooks/business_application/useCreateApplication';
import { useMyApplication } from '@/hooks/business_application/useMyApplication';
import { useUpdateApplication } from '@/hooks/business_application/useUpdateApplication';
import { PATHS } from '@/routes/paths';
import {
  EMPTY_APPLICATION_FORM,
  isDraftApplication,
  toApplicationFields,
  toApplicationFormValues,
} from '@/utils/business_application.utils';

const ApplicationFormPage = () => {
  const navigate = useNavigate();
  const { data: application, isLoading, error } = useMyApplication();
  const createApplication = useCreateApplication();
  const updateApplication = useUpdateApplication();

  if (isLoading || error || application === undefined) {
    return (
      <PageCard title="Business application">
        <QueryState isLoading={isLoading} error={error} />
      </PageCard>
    );
  }

  if (application === null) {
    return (
      <PageCard title="Business application" subtitle="Fill in your business details and upload a registration document.">
        <ApplicationForm
          defaultValues={EMPTY_APPLICATION_FORM}
          currentDocument={null}
          requireDocument
          isSaving={createApplication.isPending}
          onSubmit={(values) =>
            createApplication.mutate({ fields: toApplicationFields(values), document: values.document })
          }
        />
      </PageCard>
    );
  }

  if (isDraftApplication(application)) {
    return (
      <PageCard title="Business application" subtitle="Your draft is saved. Review and submit when you are ready.">
        <ApplicationForm
          key={application.updatedAt}
          defaultValues={toApplicationFormValues(application)}
          currentDocument={application.document}
          requireDocument={false}
          isSaving={updateApplication.isPending}
          onSubmit={(values) =>
            updateApplication.mutate({
              id: application.applicationUUID,
              fields: toApplicationFields(values),
              document: values.document,
            })
          }
          onReview={() => navigate(PATHS.BUSINESS_APPLICATION_REVIEW)}
        />
      </PageCard>
    );
  }

  return (
    <PageCard title="Business application" subtitle="Your application has been submitted and can no longer be edited.">
      <ApplicationSummary application={application} />
    </PageCard>
  );
};

export default ApplicationFormPage;
