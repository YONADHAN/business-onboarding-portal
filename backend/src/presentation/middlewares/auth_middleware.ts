import type { NextFunction, Request, Response } from 'express';
import { config } from '../../shared/config/env.validation.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../shared/constants/constants.js';
import type { Role } from '../../shared/constants/enum.js';
import { CustomError } from '../../shared/error/customErrorHandler.js';
import { GetAccessTokenFromCookie } from '../../shared/utils/cookie_helper.js';
import { verifyJwtToken } from '../../shared/utils/jwt_token_utils.js';
import { accessTokenPayloadValidationSchema } from '../validation/authentication/access_token_payload_validation_schema.js';

export const authenticate = (req: Request, _res: Response, next: NextFunction): void => {
  const accessToken = GetAccessTokenFromCookie(req);
  if (!accessToken) {
    throw new CustomError(ERROR_MESSAGES.ACCESS_TOKEN_NOT_FOUND, HTTP_STATUS_CODE.UNAUTHORIZED);
  }

  const payload = accessTokenPayloadValidationSchema.safeParse(
    verifyJwtToken(accessToken, config.jwt.accessTokenSecret),
  );
  if (!payload.success) {
    throw new CustomError(ERROR_MESSAGES.INVALID_ACCESS_TOKEN, HTTP_STATUS_CODE.UNAUTHORIZED);
  }

  req.user = payload.data;
  next();
};

export const authorizeRoles =
  (...roles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new CustomError(ERROR_MESSAGES.FORBIDDEN, HTTP_STATUS_CODE.FORBIDDEN);
    }
    next();
  };
