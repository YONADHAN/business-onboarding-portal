import type { ChangeEvent } from 'react';
import { FormError } from '@/components/common/FormError';
import type { BusinessApplicationDocument } from '@/contracts/business_application/business_application.response';
import { DOCUMENT_ACCEPT } from '@/schemas/business_application/business_application.schema';

interface DocumentUploadProps {
  value: File | null;
  currentDocument: BusinessApplicationDocument | null;
  error?: string;
  disabled?: boolean;
  onChange: (file: File | null) => void;
}

export const DocumentUpload = ({ value, currentDocument, error, disabled, onChange }: DocumentUploadProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.files?.[0] ?? null);
    event.target.value = '';
  };

  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-medium text-slate-700">Business document</span>
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-md border border-dashed px-3 py-3 ${
          error ? 'border-red-400' : 'border-slate-300'
        }`}
      >
        <div className="min-w-0 text-sm">
          {value ? (
            <span className="block truncate font-medium">{value.name}</span>
          ) : currentDocument ? (
            <a
              href={currentDocument.url}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 hover:underline"
            >
              View document ({currentDocument.fileName})
            </a>
          ) : (
            <span className="text-slate-500">No file selected</span>
          )}
          <span className="block text-xs text-slate-500">PDF, JPG or PNG, up to 5MB</span>
        </div>
        <div className="flex items-center gap-3">
          {value && (
            <button type="button" className="text-sm text-slate-500 hover:underline" onClick={() => onChange(null)}>
              Clear
            </button>
          )}
          <label
            className={`cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 ${
              disabled ? 'pointer-events-none opacity-60' : ''
            }`}
          >
            {currentDocument || value ? 'Replace file' : 'Choose file'}
            <input
              type="file"
              accept={DOCUMENT_ACCEPT}
              className="hidden"
              disabled={disabled}
              onChange={handleChange}
            />
          </label>
        </div>
      </div>
      <FormError message={error} />
    </div>
  );
};
