import { Alert } from '@/components/common/Alert';
import {
  ApplicationDecision,
  type ApplicationDecision as ApplicationDecisionValue,
} from '@/contracts/business_application/business_application.response';
import { DECISION_LABELS } from '@/utils/label.utils';
import { formatDateTime } from '@/utils/reviewer.utils';

interface DecisionSummaryProps {
  decision: ApplicationDecisionValue;
  decidedByName: string | null;
  decidedAt: string | null;
  note: string | null;
}

export const DecisionSummary = ({ decision, decidedByName, decidedAt, note }: DecisionSummaryProps) => (
  <Alert
    tone={decision === ApplicationDecision.APPROVED ? 'success' : 'danger'}
    title={`${DECISION_LABELS[decision]}${decidedByName ? ` by ${decidedByName}` : ''} on ${formatDateTime(decidedAt)}`}
  >
    {note && <p className="whitespace-pre-line">{note}</p>}
  </Alert>
);
