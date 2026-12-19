import type { NextFunction, Request, Response } from 'express';
import type { Role } from '../../shared/constants/enum.js';
export declare const authenticate: (req: Request, _res: Response, next: NextFunction) => void;
export declare const authorizeRoles: (...roles: Role[]) => (req: Request, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth_middleware.d.ts.map