import { Badge } from '@/components/common/Badge';
import type { AiRecommendation } from '@/contracts/reviewer/reviewer.response';
import { RECOMMENDATION_LABELS } from '@/utils/label.utils';

interface RecommendationBadgeProps {
  recommendation: AiRecommendation;
}

export const RecommendationBadge = ({ recommendation }: RecommendationBadgeProps) => (
  <Badge tone={RECOMMENDATION_LABELS[recommendation].tone}>{RECOMMENDATION_LABELS[recommendation].label}</Badge>
);
