import { getFieldClasses } from '@/components/common/field.styles';
import type { ApplicationStatus } from '@/contracts/business_application/business_application.response';
import { getStatusLabel } from '@/utils/label.utils';
import { REVIEWER_STATUS_FILTERS } from '@/utils/reviewer.utils';

interface StatusFilterProps {
  value: ApplicationStatus | null;
  onChange: (value: string) => void;
}

export const StatusFilter = ({ value, onChange }: StatusFilterProps) => (
  <div className="flex items-center gap-2">
    <label htmlFor="status-filter" className="text-label font-medium text-ink">
      Status
    </label>
    <select
      id="status-filter"
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value)}
      className={getFieldClasses(false, 'h-10 w-56 cursor-pointer')}
    >
      <option value="">All statuses</option>
      {REVIEWER_STATUS_FILTERS.map((status) => (
        <option key={status} value={status}>
          {getStatusLabel(status).label}
        </option>
      ))}
    </select>
  </div>
);
