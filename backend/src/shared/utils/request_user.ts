import type { Request } from 'express';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../constants/constants.js';
import { CustomError } from '../error/customErrorHandler.js';
import type { IAuthenticatedUser } from '../types/type.js';

export const getAuthenticatedUser = (req: Request): IAuthenticatedUser => {
  if (!req.user) {
    throw new CustomError(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS_CODE.UNAUTHORIZED);
  }
  return req.user;
};
