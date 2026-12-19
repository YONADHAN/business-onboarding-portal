import type { CookieOptions, Request, Response } from 'express';
import { config } from '../config/env.validation.js';
import { decodeJwtToken } from './jwt_token_utils.js';

const ACCESS_TOKEN_COOKIE = 'access_token';
const REFRESH_TOKEN_COOKIE = 'refresh_token';

const isProduction = config.server.env === 'production';

const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? config.cookie.sameSite : 'lax',
};

const getTokenExpiry = (token: string): Date | undefined => {
  const exp = decodeJwtToken(token)?.exp;
  return exp ? new Date(exp * 1000) : undefined;
};

const saveTokenCookie = (res: Response, name: string, token: string): void => {
  const expires = getTokenExpiry(token);
  res.cookie(name, token, {
    ...baseCookieOptions,
    ...(expires && { expires }),
  });
};

const SaveAccessTokenInCookie = (res: Response, token: string): void => {
  saveTokenCookie(res, ACCESS_TOKEN_COOKIE, token);
};

const ClearAccessTokenCookie = (res: Response): void => {
  res.clearCookie(ACCESS_TOKEN_COOKIE, baseCookieOptions);
};

const GetAccessTokenFromCookie = (req: Request): string | null => {
  return req.cookies?.[ACCESS_TOKEN_COOKIE] || null;
};

const SaveRefreshTokenInCookie = (res: Response, token: string): void => {
  saveTokenCookie(res, REFRESH_TOKEN_COOKIE, token);
};

const ClearRefreshTokenCookie = (res: Response): void => {
  res.clearCookie(REFRESH_TOKEN_COOKIE, baseCookieOptions);
};

const GetRefreshTokenFromCookie = (req: Request): string | null => {
  return req.cookies?.[REFRESH_TOKEN_COOKIE] || null;
};

export {
  SaveAccessTokenInCookie,
  ClearAccessTokenCookie,
  GetAccessTokenFromCookie,
  SaveRefreshTokenInCookie,
  ClearRefreshTokenCookie,
  GetRefreshTokenFromCookie,
};
