import type { Request, Response } from 'express';
declare const SaveAccessTokenInCookie: (res: Response, token: string) => void;
declare const ClearAccessTokenCookie: (res: Response) => void;
declare const GetAccessTokenFromCookie: (req: Request) => string | null;
declare const SaveRefreshTokenInCookie: (res: Response, token: string) => void;
declare const ClearRefreshTokenCookie: (res: Response) => void;
declare const GetRefreshTokenFromCookie: (req: Request) => string | null;
export { SaveAccessTokenInCookie, ClearAccessTokenCookie, GetAccessTokenFromCookie, SaveRefreshTokenInCookie, ClearRefreshTokenCookie, GetRefreshTokenFromCookie, };
//# sourceMappingURL=cookie_helper.d.ts.map