import { useEffect } from 'react';
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { isAppError } from '@/api/app_error';

export const useServerFieldErrors = <T extends FieldValues>(
  error: Error | null | undefined,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
): void => {
  useEffect(() => {
    if (!isAppError(error) || !error.fieldErrors) {
      return;
    }
    const fieldErrors = error.fieldErrors;
    fields.forEach((field) => {
      const message = fieldErrors[field];
      if (message) {
        setError(field, { type: 'server', message });
      }
    });
  }, [error, setError, fields]);
};
