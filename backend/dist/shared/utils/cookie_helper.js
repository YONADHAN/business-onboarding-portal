import { config } from '../config/env.validation.js';
import { decodeJwtToken } from './jwt_token_utils.js';
const ACCESS_TOKEN_COOKIE = 'access_token';
const REFRESH_TOKEN_COOKIE = 'refresh_token';
const isProduction = config.server.env === 'production';
const baseCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? config.cookie.sameSite : 'lax',
};
const getTokenExpiry = (token) => {
    const exp = decodeJwtToken(token)?.exp;
    return exp ? new Date(exp * 1000) : undefined;
};
const saveTokenCookie = (res, name, token) => {
    const expires = getTokenExpiry(token);
    res.cookie(name, token, {
        ...baseCookieOptions,
        ...(expires && { expires }),
    });
};
const SaveAccessTokenInCookie = (res, token) => {
    saveTokenCookie(res, ACCESS_TOKEN_COOKIE, token);
};
const ClearAccessTokenCookie = (res) => {
    res.clearCookie(ACCESS_TOKEN_COOKIE, baseCookieOptions);
};
const GetAccessTokenFromCookie = (req) => {
    return req.cookies?.[ACCESS_TOKEN_COOKIE] || null;
};
const SaveRefreshTokenInCookie = (res, token) => {
    saveTokenCookie(res, REFRESH_TOKEN_COOKIE, token);
};
const ClearRefreshTokenCookie = (res) => {
    res.clearCookie(REFRESH_TOKEN_COOKIE, baseCookieOptions);
};
const GetRefreshTokenFromCookie = (req) => {
    return req.cookies?.[REFRESH_TOKEN_COOKIE] || null;
};
export { SaveAccessTokenInCookie, ClearAccessTokenCookie, GetAccessTokenFromCookie, SaveRefreshTokenInCookie, ClearRefreshTokenCookie, GetRefreshTokenFromCookie, };
//# sourceMappingURL=cookie_helper.js.map