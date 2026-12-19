import { RecommendationBadge } from '@/components/reviewer/RecommendationBadge';
import { RiskBadge } from '@/components/reviewer/RiskBadge';
import type { AiReview, FieldCheckResult } from '@/contracts/reviewer/reviewer.response';
import { formatConfidence, formatDateTime, humanize } from '@/utils/reviewer.utils';

const FIELD_RESULT_STYLES: Record<FieldCheckResult, string> = {
  MATCH: 'text-green-700',
  MISMATCH: 'text-red-700',
  NOT_FOUND: 'text-amber-700',
};

const ISSUE_STYLES: Record<AiReview['issues'][number]['severity'], string> = {
  LOW: 'border-slate-200 bg-slate-50',
  MEDIUM: 'border-amber-200 bg-amber-50',
  HIGH: 'border-red-200 bg-red-50',
};

interface AiReviewPanelProps {
  review: AiReview;
}

export const AiReviewPanel = ({ review }: AiReviewPanelProps) => (
  <div className="flex flex-col gap-6">
    <div className="flex flex-wrap items-center gap-3">
      <RecommendationBadge recommendation={review.recommendation} />
      <RiskBadge riskLevel={review.riskLevel} />
      <span className="text-xs text-slate-500">
        Confidence {formatConfidence(review.confidence)} · {review.provider} · {review.model} ·{' '}
        {formatDateTime(review.reviewedAt)}
      </span>
    </div>

    <p className="text-sm text-slate-700">{review.summary}</p>

    {review.errorReason && (
      <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">AI review failed: {review.errorReason}</p>
    )}

    {review.fieldChecks.length > 0 && (
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="py-2 pr-4">Field</th>
              <th className="py-2 pr-4">Submitted</th>
              <th className="py-2 pr-4">In document</th>
              <th className="py-2 pr-4">Result</th>
              <th className="py-2">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {review.fieldChecks.map((check) => (
              <tr key={check.field}>
                <td className="py-2 pr-4 font-medium">{humanize(check.field)}</td>
                <td className="py-2 pr-4">{check.submittedValue}</td>
                <td className="py-2 pr-4">{check.documentValue ?? '-'}</td>
                <td className={`py-2 pr-4 font-medium ${FIELD_RESULT_STYLES[check.result]}`}>{humanize(check.result)}</td>
                <td className="py-2 text-slate-600">{check.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold">Issues</h3>
      {review.issues.length === 0 ? (
        <p className="text-sm text-slate-500">No issues found.</p>
      ) : (
        review.issues.map((issue, index) => (
          <div key={`${issue.code}-${index}`} className={`rounded-md border p-3 text-sm ${ISSUE_STYLES[issue.severity]}`}>
            <span className="font-medium">
              {issue.severity} · {issue.code}
            </span>
            <p className="text-slate-700">{issue.message}</p>
          </div>
        ))
      )}
    </div>

    <details className="text-sm">
      <summary className="cursor-pointer text-slate-500">Audit trail ({review.steps.length} steps)</summary>
      <ul className="mt-2 flex flex-col gap-1">
        {review.steps.map((step, index) => (
          <li key={`${step.step}-${index}`} className="text-xs text-slate-600">
            {formatDateTime(step.at)} · <span className="font-medium">{step.step}</span> · {step.status} · {step.detail}
          </li>
        ))}
      </ul>
    </details>
  </div>
);
