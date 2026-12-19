import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/business_application/StatusBadge';
import { RiskBadge } from '@/components/reviewer/RiskBadge';
import type { ReviewerApplicationListItem } from '@/contracts/reviewer/reviewer.response';
import { buildReviewerApplicationPath } from '@/routes/paths';
import { formatDate } from '@/utils/business_application.utils';

interface ReviewerApplicationsTableProps {
  items: ReviewerApplicationListItem[];
}

const HEADER_CELL = 'h-10 px-4 text-left text-xs font-medium text-ink-secondary first:pl-6 last:pr-6';
const BODY_CELL = 'h-12 px-4 first:pl-6 last:pr-6';

export const ReviewerApplicationsTable = ({ items }: ReviewerApplicationsTableProps) => {
  if (items.length === 0) {
    return <p className="px-6 py-10 text-center text-sm text-ink-secondary">No applications match this filter.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b border-divider bg-page">
          <tr>
            <th scope="col" className={HEADER_CELL}>
              Application no.
            </th>
            <th scope="col" className={HEADER_CELL}>
              Business
            </th>
            <th scope="col" className={HEADER_CELL}>
              Registration no.
            </th>
            <th scope="col" className={HEADER_CELL}>
              Submitted
            </th>
            <th scope="col" className={HEADER_CELL}>
              AI risk
            </th>
            <th scope="col" className={HEADER_CELL}>
              Status
            </th>
            <th scope="col" className={`${HEADER_CELL} text-right`}>
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-divider">
          {items.map((item) => (
            <tr key={item.applicationUUID} className="transition-colors hover:bg-navy-50">
              <td className={`${BODY_CELL} whitespace-nowrap text-ink-secondary`}>{item.applicationUUID}</td>
              <td className={BODY_CELL}>
                <p className="font-medium text-ink">{item.businessName}</p>
                <p className="text-xs text-ink-secondary">{item.ownerName}</p>
              </td>
              <td className={`${BODY_CELL} whitespace-nowrap text-ink-secondary`}>{item.registrationNumber}</td>
              <td className={`${BODY_CELL} whitespace-nowrap text-ink-secondary`}>{formatDate(item.submittedAt)}</td>
              <td className={BODY_CELL}>
                {item.aiReview ? (
                  <RiskBadge riskLevel={item.aiReview.riskLevel} />
                ) : (
                  <span className="text-ink-muted">Pending</span>
                )}
              </td>
              <td className={BODY_CELL}>
                <StatusBadge status={item.status} />
              </td>
              <td className={`${BODY_CELL} text-right`}>
                <Link
                  to={buildReviewerApplicationPath(item.applicationUUID)}
                  className="font-medium text-navy-700 hover:text-navy-900 hover:underline"
                >
                  Review
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
