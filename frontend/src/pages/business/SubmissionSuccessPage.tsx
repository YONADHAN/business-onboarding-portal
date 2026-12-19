import { Link } from 'react-router-dom';
import { ApplicationProgress } from '@/components/business_application/ApplicationProgress';
import { getButtonClasses } from '@/components/common/button.styles';
import { Alert } from '@/components/common/Alert';
import { Card } from '@/components/common/Card';
import { PageHeader } from '@/components/common/PageHeader';
import { PATHS } from '@/routes/paths';

const SUBMITTED_STEP_INDEX = 1;

const SubmissionSuccessPage = () => (
  <>
    <PageHeader title="Application submitted" description="Thank you. We have received your application." />
    <ApplicationProgress currentStep={SUBMITTED_STEP_INDEX} />
    <Card>
      <div className="flex flex-col gap-6">
        <Alert tone="success" title="Your application has been submitted for review.">
          Our team will check your details and registration document. You can follow the status of your application
          at any time.
        </Alert>
        <div className="flex justify-end border-t border-divider pt-6">
          <Link to={PATHS.BUSINESS_APPLICATION} className={getButtonClasses('primary')}>
            View application
          </Link>
        </div>
      </div>
    </Card>
  </>
);

export default SubmissionSuccessPage;
