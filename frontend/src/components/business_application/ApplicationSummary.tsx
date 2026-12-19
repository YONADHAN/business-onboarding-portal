import { DocumentLink } from '@/components/business_application/DocumentLink';
import { DocumentRow } from '@/components/business_application/DocumentRow';
import { CardSection } from '@/components/common/CardSection';
import { DefinitionList } from '@/components/common/DefinitionList';
import type { BusinessApplication } from '@/contracts/business_application/business_application.response';
import { getApplicationDetailItems, getDocumentTypeLabel } from '@/utils/business_application.utils';

interface ApplicationSummaryProps {
  application: BusinessApplication;
}

export const ApplicationDocument = ({ application }: ApplicationSummaryProps) =>
  application.document ? (
    <DocumentRow
      typeLabel={getDocumentTypeLabel(application.document.mimeType, application.document.fileName)}
      fileName={application.document.fileName}
      actions={<DocumentLink url={application.document.url} fileName={application.document.fileName} />}
    />
  ) : (
    <p className="text-sm text-ink-secondary">No document has been uploaded.</p>
  );

export const ApplicationSummary = ({ application }: ApplicationSummaryProps) => (
  <div className="flex flex-col gap-6">
    <CardSection title="Business details">
      <DefinitionList items={getApplicationDetailItems(application)} />
    </CardSection>
    <CardSection title="Registration document">
      <ApplicationDocument application={application} />
    </CardSection>
  </div>
);
