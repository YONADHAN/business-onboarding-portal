import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { DocumentLink } from '@/components/business_application/DocumentLink';
import { DocumentRow } from '@/components/business_application/DocumentRow';
import { Button } from '@/components/common/Button';
import { FormError } from '@/components/common/FormError';
import type { BusinessApplicationDocument } from '@/contracts/business_application/business_application.response';
import { DOCUMENT_ACCEPT } from '@/schemas/business_application/business_application.schema';
import { formatFileSize, getDocumentTypeLabel } from '@/utils/business_application.utils';

interface DocumentUploadProps {
  value: File | null;
  currentDocument: BusinessApplicationDocument | null;
  error?: string;
  disabled?: boolean;
  onChange: (file: File | null) => void;
}

export const DocumentUpload = ({ value, currentDocument, error, disabled = false, onChange }: DocumentUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.files?.[0] ?? null);
    event.target.value = '';
  };

  const handleDragOver = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (!disabled && file) {
      onChange(file);
    }
  };

  const openFilePicker = () => inputRef.current?.click();

  const dropZoneBorder = error ? 'border-danger' : isDragging ? 'border-navy-700 bg-navy-50' : 'border-border bg-page';

  return (
    <div className="flex flex-col gap-1.5">
      <input
        ref={inputRef}
        id="document"
        type="file"
        accept={DOCUMENT_ACCEPT}
        className="sr-only"
        disabled={disabled}
        aria-invalid={Boolean(error)}
        onChange={handleChange}
      />

      {value ? (
        <DocumentRow
          typeLabel={getDocumentTypeLabel(value.type, value.name)}
          fileName={value.name}
          meta={`${formatFileSize(value.size)} · Not saved yet`}
          actions={
            <Button variant="ghost" disabled={disabled} onClick={() => onChange(null)}>
              Remove
            </Button>
          }
        />
      ) : currentDocument ? (
        <DocumentRow
          typeLabel={getDocumentTypeLabel(currentDocument.mimeType, currentDocument.fileName)}
          fileName={currentDocument.fileName}
          meta="Uploaded"
          actions={
            <>
              <DocumentLink url={currentDocument.url} fileName={currentDocument.fileName} />
              <Button variant="ghost" disabled={disabled} onClick={openFilePicker}>
                Replace
              </Button>
            </>
          }
        />
      ) : (
        <label
          htmlFor="document"
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center gap-1 rounded-card border border-dashed px-6 py-8 text-center transition-colors ${dropZoneBorder} ${
            disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:border-navy-700'
          }`}
        >
          <span className="text-sm font-medium text-navy-700">Upload registration certificate</span>
          <span className="text-xs text-ink-secondary">Click to browse or drag and drop the file here</span>
          <span className="text-xs text-ink-muted">PDF, JPG or PNG · max 5 MB</span>
        </label>
      )}

      <FormError message={error} />
    </div>
  );
};
