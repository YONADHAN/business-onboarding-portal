import {
  ApplicationStatus,
  type ApplicationStatus as ApplicationStatusValue,
} from '@/contracts/business_application/business_application.response';

const STATUS_STYLES: Record<ApplicationStatusValue, { label: string; className: string }> = {
  [ApplicationStatus.DRAFT]: { label: 'Draft', className: 'bg-slate-100 text-slate-700' },
  [ApplicationStatus.SUBMITTED]: { label: 'Submitted', className: 'bg-blue-100 text-blue-700' },
  [ApplicationStatus.AI_REVIEW_IN_PROGRESS]: { label: 'Under review', className: 'bg-amber-100 text-amber-700' },
  [ApplicationStatus.AI_REVIEWED]: { label: 'Under review', className: 'bg-amber-100 text-amber-700' },
  [ApplicationStatus.AI_FAILED]: { label: 'Under review', className: 'bg-amber-100 text-amber-700' },
  [ApplicationStatus.APPROVED]: { label: 'Approved', className: 'bg-green-100 text-green-700' },
  [ApplicationStatus.REJECTED]: { label: 'Rejected', className: 'bg-red-100 text-red-700' },
};

interface StatusBadgeProps {
  status: ApplicationStatusValue;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const { label, className } = STATUS_STYLES[status];

  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${className}`}>{label}</span>;
};
