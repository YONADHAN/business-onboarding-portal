import type { AiRecommendation } from '@/contracts/reviewer/reviewer.response';

const RECOMMENDATION_STYLES: Record<AiRecommendation, { label: string; className: string }> = {
  LIKELY_APPROVE: { label: 'Likely approve', className: 'bg-green-100 text-green-700' },
  NEEDS_ATTENTION: { label: 'Needs attention', className: 'bg-amber-100 text-amber-700' },
  LIKELY_REJECT: { label: 'Likely reject', className: 'bg-red-100 text-red-700' },
  MANUAL_REVIEW: { label: 'Manual review', className: 'bg-slate-200 text-slate-700' },
};

interface RecommendationBadgeProps {
  recommendation: AiRecommendation;
}

export const RecommendationBadge = ({ recommendation }: RecommendationBadgeProps) => {
  const { label, className } = RECOMMENDATION_STYLES[recommendation];

  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${className}`}>{label}</span>;
};
