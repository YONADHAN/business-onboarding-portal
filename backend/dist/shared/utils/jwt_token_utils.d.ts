import type { JwtPayload, SignOptions } from 'jsonwebtoken';
export declare function generateJwtToken<T extends object>(payload: T, secret: string, expiresIn?: SignOptions['expiresIn']): string;
export declare function verifyJwtToken(token: string, secret: string): JwtPayload | null;
export declare function decodeJwtToken(token: string): JwtPayload | null;
//# sourceMappingURL=jwt_token_utils.d.ts.map