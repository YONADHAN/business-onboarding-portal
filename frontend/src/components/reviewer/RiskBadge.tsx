import type { RiskLevel } from '@/contracts/reviewer/reviewer.response';

const RISK_STYLES: Record<RiskLevel, string> = {
  LOW: 'bg-green-100 text-green-700',
  MEDIUM: 'bg-amber-100 text-amber-700',
  HIGH: 'bg-red-100 text-red-700',
};

interface RiskBadgeProps {
  riskLevel: RiskLevel;
}

export const RiskBadge = ({ riskLevel }: RiskBadgeProps) => (
  <span className={`rounded-full px-3 py-1 text-xs font-medium ${RISK_STYLES[riskLevel]}`}>{riskLevel} risk</span>
);
