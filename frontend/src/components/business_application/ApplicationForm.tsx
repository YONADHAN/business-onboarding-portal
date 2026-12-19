import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { DocumentUpload } from '@/components/business_application/DocumentUpload';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import type { BusinessApplicationDocument } from '@/contracts/business_application/business_application.response';
import {
  buildBusinessApplicationSchema,
  type BusinessApplicationFormValues,
} from '@/schemas/business_application/business_application.schema';
import { getTomorrowDateInput } from '@/utils/business_application.utils';

interface ApplicationFormProps {
  defaultValues: BusinessApplicationFormValues;
  currentDocument: BusinessApplicationDocument | null;
  requireDocument: boolean;
  isSaving: boolean;
  onSubmit: (values: BusinessApplicationFormValues) => void;
  onReview?: () => void;
}

export const ApplicationForm = ({
  defaultValues,
  currentDocument,
  requireDocument,
  isSaving,
  onSubmit,
  onReview,
}: ApplicationFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<BusinessApplicationFormValues>({
    resolver: zodResolver(buildBusinessApplicationSchema(requireDocument)),
    defaultValues,
  });

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Business name" error={errors.businessName?.message} {...register('businessName')} />
        <Input
          label="Registration number"
          error={errors.registrationNumber?.message}
          {...register('registrationNumber')}
        />
        <Input
          label="Registration expiry date"
          type="date"
          min={getTomorrowDateInput()}
          error={errors.registrationExpiryDate?.message}
          {...register('registrationExpiryDate')}
        />
        <Input label="Owner name" error={errors.ownerName?.message} {...register('ownerName')} />
        <Input
          label="Contact email"
          type="email"
          autoComplete="email"
          error={errors.contactEmail?.message}
          {...register('contactEmail')}
        />
      </div>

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

      <div className={`grid gap-3 ${onReview ? 'sm:grid-cols-2' : ''}`}>
        <Button type="submit" isLoading={isSaving}>
          Save draft
        </Button>
        {onReview && (
          <Button
            variant="secondary"
            className="w-full"
            disabled={isDirty || isSaving}
            title={isDirty ? 'Save your changes before reviewing' : undefined}
            onClick={onReview}
          >
            Review &amp; submit
          </Button>
        )}
      </div>
      {onReview && isDirty && <p className="text-xs text-slate-500">Save your changes before reviewing.</p>}
    </form>
  );
};
