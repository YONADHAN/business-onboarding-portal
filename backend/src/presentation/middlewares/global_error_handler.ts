import type { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import { ZodError } from 'zod';
import { CustomError } from '../../shared/error/customErrorHandler.js';
import { logger } from '../../shared/logger/logger.js';
import { ERROR_MESSAGES } from '../../shared/constants/constants.js';

const GENERIC_ERROR_MESSAGE = 'Something went wrong. Please try again later.';
const VALIDATION_ERROR_MESSAGE = 'Please check the highlighted fields.';
const INVALID_REQUEST_MESSAGE = 'The request could not be processed.';
const FILE_UPLOAD_ERROR_MESSAGE = 'The file could not be uploaded.';
const INTERNAL_ERROR_STATUS = 500;
const BAD_REQUEST_STATUS = 400;

interface ErrorBody {
  success: false;
  message: string;
  errors?: Record<string, string>;
}

const toFieldErrors = (error: ZodError): Record<string, string> =>
  error.issues.reduce<Record<string, string>>((fieldErrors, issue) => {
    const field = issue.path.map(String).join('.') || 'form';
    if (!fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
    return fieldErrors;
  }, {});

const isBodyParseError = (err: Error): boolean =>
  err instanceof SyntaxError && 'type' in err && err.type === 'entity.parse.failed';

const buildErrorResponse = (err: Error): { statusCode: number; body: ErrorBody } => {
  if (err instanceof CustomError) {
    const isServerError = err.statusCode >= INTERNAL_ERROR_STATUS;
    return {
      statusCode: err.statusCode,
      body: { success: false, message: isServerError ? GENERIC_ERROR_MESSAGE : err.message },
    };
  }

  if (err instanceof ZodError) {
    return {
      statusCode: BAD_REQUEST_STATUS,
      body: { success: false, message: VALIDATION_ERROR_MESSAGE, errors: toFieldErrors(err) },
    };
  }

  if (err instanceof multer.MulterError) {
    return {
      statusCode: BAD_REQUEST_STATUS,
      body: {
        success: false,
        message: err.code === 'LIMIT_FILE_SIZE' ? ERROR_MESSAGES.DOCUMENT_TOO_LARGE : FILE_UPLOAD_ERROR_MESSAGE,
      },
    };
  }

  if (isBodyParseError(err)) {
    return { statusCode: BAD_REQUEST_STATUS, body: { success: false, message: INVALID_REQUEST_MESSAGE } };
  }

  return { statusCode: INTERNAL_ERROR_STATUS, body: { success: false, message: GENERIC_ERROR_MESSAGE } };
};

export const globalErrorHandler = (err: Error, req: Request, res: Response, _next: NextFunction) => {
  const requestId = req.requestId ?? 'unknown';

  logger.error(`[${requestId}] ${err.name}: ${err.message} - ${req.method} ${req.originalUrl}\n${err.stack ?? ''}`);

  const { statusCode, body } = buildErrorResponse(err);

  return res.status(statusCode).json(body);
};
