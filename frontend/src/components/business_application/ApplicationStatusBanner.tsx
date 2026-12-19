import { Alert } from '@/components/common/Alert';
import {
  ApplicationDecision,
  type BusinessApplication,
} from '@/contracts/business_application/business_application.response';
import { formatDate } from '@/utils/business_application.utils';

interface ApplicationStatusBannerProps {
  application: BusinessApplication;
}

export const ApplicationStatusBanner = ({ application }: ApplicationStatusBannerProps) => {
  if (application.decision === ApplicationDecision.APPROVED) {
    return (
      <Alert tone="success" title={`Your application was approved on ${formatDate(application.decidedAt)}.`}>
        {application.decisionNote && <p className="whitespace-pre-line">{application.decisionNote}</p>}
      </Alert>
    );
  }

  if (application.decision === ApplicationDecision.REJECTED) {
    return (
      <Alert tone="danger" title={`Your application was rejected on ${formatDate(application.decidedAt)}.`}>
        {application.decisionNote && <p className="whitespace-pre-line">{application.decisionNote}</p>}
      </Alert>
    );
  }

  return (
    <Alert
      tone="info"
      title="Your application has been submitted and is under review. It can no longer be edited."
    />
  );
};
