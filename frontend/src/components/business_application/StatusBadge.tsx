import { Badge } from '@/components/common/Badge';
import type { ApplicationStatus } from '@/contracts/business_application/business_application.response';
import { getStatusLabel, type StatusAudience } from '@/utils/label.utils';

interface StatusBadgeProps {
  status: ApplicationStatus;
  audience?: StatusAudience;
}

export const StatusBadge = ({ status, audience = 'reviewer' }: StatusBadgeProps) => {
  const { label, tone } = getStatusLabel(status, audience);

  return <Badge tone={tone}>{label}</Badge>;
};
