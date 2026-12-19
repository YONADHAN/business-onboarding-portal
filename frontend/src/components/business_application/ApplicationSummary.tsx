import { StatusBadge } from '@/components/business_application/StatusBadge';
import type { BusinessApplication } from '@/contracts/business_application/business_application.response';
import { formatDate } from '@/utils/business_application.utils';

interface ApplicationSummaryProps {
  application: BusinessApplication;
}

export const ApplicationSummary = ({ application }: ApplicationSummaryProps) => {
  const rows: { label: string; value: string }[] = [
    { label: 'Application ID', value: application.applicationUUID },
    { label: 'Business name', value: application.businessName },
    { label: 'Registration number', value: application.registrationNumber },
    { label: 'Registration expiry date', value: formatDate(application.registrationExpiryDate) },
    { label: 'Owner name', value: application.ownerName },
    { label: 'Contact email', value: application.contactEmail },
    { label: 'Submitted on', value: formatDate(application.submittedAt) },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Application details</h2>
        <StatusBadge status={application.status} />
      </div>
      <dl className="grid gap-4 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-xs uppercase tracking-wide text-slate-500">{row.label}</dt>
            <dd className="mt-1 text-sm font-medium break-words">{row.value}</dd>
          </div>
        ))}
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500">Business document</dt>
          <dd className="mt-1 text-sm">
            {application.document ? (
              <a
                href={application.document.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-indigo-600 hover:underline"
              >
                View document ({application.document.fileName})
              </a>
            ) : (
              <span className="text-red-600">No document uploaded</span>
            )}
          </dd>
        </div>
      </dl>
      {application.rejectionReason && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{application.rejectionReason}</p>
      )}
    </div>
  );
};
