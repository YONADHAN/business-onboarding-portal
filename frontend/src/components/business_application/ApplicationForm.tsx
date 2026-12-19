import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { DocumentUpload } from '@/components/business_application/DocumentUpload';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { CardSection } from '@/components/common/CardSection';
import { Input } from '@/components/common/Input';
import type { BusinessApplicationDocument } from '@/contracts/business_application/business_application.response';
import { useServerFieldErrors } from '@/hooks/useServerFieldErrors';
import {
  buildBusinessApplicationSchema,
  type BusinessApplicationFormValues,
} from '@/schemas/business_application/business_application.schema';
import { getTomorrowDateInput } from '@/utils/business_application.utils';

const APPLICATION_FIELDS = [
  'businessName',
  'registrationNumber',
  'registrationExpiryDate',
  'ownerName',
  'contactEmail',
  'document',
] as const;

interface ApplicationFormProps {
  defaultValues: BusinessApplicationFormValues;
  currentDocument: BusinessApplicationDocument | null;
  requireDocument: boolean;
  isSaving: boolean;
  serverError?: Error | null;
  onSubmit: (values: BusinessApplicationFormValues) => void;
  onReview?: () => void;
}

export const ApplicationForm = ({
  defaultValues,
  currentDocument,
  requireDocument,
  isSaving,
  serverError,
  onSubmit,
  onReview,
}: ApplicationFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isDirty },
  } = useForm<BusinessApplicationFormValues>({
    resolver: zodResolver(buildBusinessApplicationSchema(requireDocument)),
    defaultValues,
  });

  useServerFieldErrors(serverError, setError, APPLICATION_FIELDS);

  const canReview = Boolean(onReview) && !isDirty && currentDocument !== null && !isSaving;
  const footerNote = isDirty
    ? 'You have unsaved changes. Save the draft before you review and submit.'
    : 'You can edit your application until you submit it.';

  return (
    <Card>
      <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)} noValidate>
        <CardSection title="Business details" description="Enter the details exactly as they appear on your registration certificate.">
          <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
            <Input label="Business name" required error={errors.businessName?.message} {...register('businessName')} />
            <Input
              label="Registration number"
              required
              error={errors.registrationNumber?.message}
              {...register('registrationNumber')}
            />
            <Input
              label="Registration expiry date"
              type="date"
              required
              min={getTomorrowDateInput()}
              error={errors.registrationExpiryDate?.message}
              {...register('registrationExpiryDate')}
            />
            <Input label="Owner name" required error={errors.ownerName?.message} {...register('ownerName')} />
            <Input
              label="Contact email"
              type="email"
              autoComplete="email"
              required
              error={errors.contactEmail?.message}
              {...register('contactEmail')}
            />
          </div>
        </CardSection>

        <CardSection
          title="Registration document"
          description="Upload a clear copy of your business registration certificate."
        >
          <Controller
            control={control}
            name="document"
            render={({ field }) => (
              <DocumentUpload
                value={field.value}
                currentDocument={currentDocument}
                error={errors.document?.message}
                disabled={isSaving}
                onChange={field.onChange}
              />
            )}
          />
        </CardSection>

        <div className="flex flex-col gap-4 border-t border-divider pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-secondary">{footerNote}</p>
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <Button type="submit" variant="secondary" isLoading={isSaving}>
              Save draft
            </Button>
            <Button
              disabled={!canReview}
              title={canReview ? undefined : 'Save a complete draft with a document to continue'}
              onClick={onReview}
            >
              Review &amp; submit
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
};
