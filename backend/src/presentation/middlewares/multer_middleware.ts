import multer, { type FileFilterCallback } from 'multer';
import type { Request } from 'express';
import {
  ALLOWED_DOCUMENT_MIME_TYPES,
  DOCUMENT_FIELD_NAME,
  ERROR_MESSAGES,
  HTTP_STATUS_CODE,
  MAX_DOCUMENT_SIZE_BYTES,
} from '../../shared/constants/constants.js';
import { CustomError } from '../../shared/error/customErrorHandler.js';

const fileFilter = (_req: Request, file: Express.Multer.File, cb: FileFilterCallback): void => {
  if (ALLOWED_DOCUMENT_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
    return;
  }
  cb(new CustomError(ERROR_MESSAGES.INVALID_DOCUMENT_TYPE, HTTP_STATUS_CODE.BAD_REQUEST));
};

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: {
    fileSize: MAX_DOCUMENT_SIZE_BYTES,
    files: 1,
  },
});

export const uploadDocument = upload.single(DOCUMENT_FIELD_NAME);
