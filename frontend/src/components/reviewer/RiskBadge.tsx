import { Badge } from '@/components/common/Badge';
import type { RiskLevel } from '@/contracts/reviewer/reviewer.response';
import { RISK_LABELS } from '@/utils/label.utils';

interface RiskBadgeProps {
  riskLevel: RiskLevel;
}

export const RiskBadge = ({ riskLevel }: RiskBadgeProps) => (
  <Badge tone={RISK_LABELS[riskLevel].tone}>{RISK_LABELS[riskLevel].label}</Badge>
);
