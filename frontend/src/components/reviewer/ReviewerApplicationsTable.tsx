import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/business_application/StatusBadge';
import { RecommendationBadge } from '@/components/reviewer/RecommendationBadge';
import { RiskBadge } from '@/components/reviewer/RiskBadge';
import type { ReviewerApplicationListItem } from '@/contracts/reviewer/reviewer.response';
import { buildReviewerApplicationPath } from '@/routes/paths';
import { formatDateTime } from '@/utils/reviewer.utils';

interface ReviewerApplicationsTableProps {
  items: ReviewerApplicationListItem[];
}

export const ReviewerApplicationsTable = ({ items }: ReviewerApplicationsTableProps) => {
  if (items.length === 0) {
    return <p className="text-sm text-slate-500">No submitted applications yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="py-2 pr-4">Business</th>
            <th className="py-2 pr-4">Submitted</th>
            <th className="py-2 pr-4">Status</th>
            <th className="py-2 pr-4">AI result</th>
            <th className="py-2" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((item) => (
            <tr key={item.applicationUUID}>
              <td className="py-3 pr-4">
                <p className="font-medium">{item.businessName}</p>
                <p className="text-xs text-slate-500">
                  {item.applicationUUID} · {item.ownerName}
                </p>
              </td>
              <td className="py-3 pr-4 text-slate-600">{formatDateTime(item.submittedAt)}</td>
              <td className="py-3 pr-4">
                <StatusBadge status={item.status} />
              </td>
              <td className="py-3 pr-4">
                {item.aiReview ? (
                  <div className="flex flex-wrap gap-2">
                    <RecommendationBadge recommendation={item.aiReview.recommendation} />
                    <RiskBadge riskLevel={item.aiReview.riskLevel} />
                  </div>
                ) : (
                  <span className="text-xs text-slate-500">Pending</span>
                )}
              </td>
              <td className="py-3 text-right">
                <Link
                  to={buildReviewerApplicationPath(item.applicationUUID)}
                  className="text-sm font-medium text-indigo-600 hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
