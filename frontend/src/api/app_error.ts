export class AppError extends Error {
  readonly status: number | undefined;
  readonly fieldErrors: Record<string, string> | undefined;

  constructor(message: string, status?: number, fieldErrors?: Record<string, string>) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export const isAppError = (error: unknown): error is AppError => error instanceof AppError;
