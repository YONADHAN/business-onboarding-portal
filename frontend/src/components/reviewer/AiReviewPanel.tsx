import { Badge } from '@/components/common/Badge';
import { Alert } from '@/components/common/Alert';
import { RecommendationBadge } from '@/components/reviewer/RecommendationBadge';
import { RiskBadge } from '@/components/reviewer/RiskBadge';
import type { AiReview, FieldCheckResult } from '@/contracts/reviewer/reviewer.response';
import {
  FIELD_CHECK_LABELS,
  getFieldLabel,
  SEVERITY_LABELS,
  SEVERITY_ORDER,
  STEP_STATUS_LABELS,
  toSentenceCase,
} from '@/utils/label.utils';
import { formatConfidence, formatDateTime } from '@/utils/reviewer.utils';

const FIELD_RESULT_CLASSES: Record<FieldCheckResult, string> = {
  MATCH: 'text-success',
  MISMATCH: 'text-danger',
  NOT_FOUND: 'text-warning',
};

const SEVERITY_TEXT_CLASSES: Record<AiReview['issues'][number]['severity'], string> = {
  HIGH: 'text-danger',
  MEDIUM: 'text-warning',
  LOW: 'text-ink-secondary',
};

interface AiReviewPanelProps {
  review: AiReview;
}

const SubHeading = ({ children }: { children: string }) => (
  <h3 className="mb-2 text-sm text-navy-900">{children}</h3>
);

export const AiReviewPanel = ({ review }: AiReviewPanelProps) => {
  const isMock = review.provider === 'MOCK';
  const issueGroups = SEVERITY_ORDER.map((severity) => ({
    severity,
    issues: review.issues.filter((issue) => issue.severity === severity),
  })).filter((group) => group.issues.length > 0);

  return (
    <div className="flex flex-col gap-5">
      {isMock && (
        <Alert tone="warning" title="Mock mode">
          This assessment was produced by the mock provider, not a live AI model.
        </Alert>
      )}

      <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2.5 text-sm">
        <dt className="text-ink-secondary">Recommendation</dt>
        <dd>
          <RecommendationBadge recommendation={review.recommendation} />
        </dd>
        <dt className="text-ink-secondary">Risk</dt>
        <dd>
          <RiskBadge riskLevel={review.riskLevel} />
        </dd>
        <dt className="text-ink-secondary">Confidence</dt>
        <dd className="font-medium text-ink">{formatConfidence(review.confidence)}</dd>
        <dt className="text-ink-secondary">Reviewed</dt>
        <dd className="text-ink">{formatDateTime(review.reviewedAt)}</dd>
        <dt className="text-ink-secondary">Model</dt>
        <dd className="flex items-center gap-2 break-all text-ink-secondary">
          {isMock ? <Badge tone="neutral">Mock mode</Badge> : review.model}
        </dd>
      </dl>

      <div>
        <SubHeading>Summary</SubHeading>
        <p className="text-sm text-ink">{review.summary}</p>
      </div>

      {review.errorReason && (
        <Alert tone="danger" title="The AI review could not be completed.">
          {review.errorReason}
        </Alert>
      )}

      {review.fieldChecks.length > 0 && (
        <div>
          <SubHeading>Field checks</SubHeading>
          <table className="w-full text-sm">
            <thead className="border-b border-divider bg-page">
              <tr>
                <th scope="col" className="h-9 px-3 text-left text-xs font-medium text-ink-secondary">
                  Field
                </th>
                <th scope="col" className="h-9 px-3 text-right text-xs font-medium text-ink-secondary">
                  Result
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-divider">
              {review.fieldChecks.map((check) => (
                <tr key={check.field} className="align-top">
                  <td className="px-3 py-2.5">
                    <p className="font-medium text-ink">{getFieldLabel(check.field)}</p>
                    <p className="text-xs text-ink-secondary">Submitted: {check.submittedValue}</p>
                    <p className="text-xs text-ink-secondary">Document: {check.documentValue ?? 'Not found'}</p>
                    {check.note && <p className="mt-1 text-xs text-ink-muted">{check.note}</p>}
                  </td>
                  <td className={`px-3 py-2.5 text-right font-medium whitespace-nowrap ${FIELD_RESULT_CLASSES[check.result]}`}>
                    {FIELD_CHECK_LABELS[check.result]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div>
        <SubHeading>Issues</SubHeading>
        {issueGroups.length === 0 ? (
          <p className="text-sm text-ink-secondary">No issues were found.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {issueGroups.map((group) => (
              <div key={group.severity}>
                <p className={`text-xs font-medium ${SEVERITY_TEXT_CLASSES[group.severity]}`}>
                  {SEVERITY_LABELS[group.severity]} ({group.issues.length})
                </p>
                <ul className="mt-1.5 flex flex-col gap-2">
                  {group.issues.map((issue, index) => (
                    <li key={`${issue.code}-${index}`} className="border-l-2 border-divider pl-3 text-sm">
                      <p className="text-ink">{issue.message}</p>
                      <p className="text-xs text-ink-muted">{toSentenceCase(issue.code)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {review.steps.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer text-navy-700 hover:text-navy-900">
            Processing history ({review.steps.length} steps)
          </summary>
          <ol className="mt-2 flex flex-col gap-1.5">
            {review.steps.map((step, index) => (
              <li key={`${step.step}-${index}`} className="text-xs text-ink-secondary">
                <span className="font-medium text-ink">{toSentenceCase(step.step)}</span> ·{' '}
                {STEP_STATUS_LABELS[step.status]} · {formatDateTime(step.at)}
                {step.detail && <span className="block text-ink-muted">{step.detail}</span>}
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
};
