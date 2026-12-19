import 'express';
import type { Role } from '../constants/enum.js';
export interface IAuthenticatedUser {
    userId: string;
    userUUID: string;
    email: string;
    name: string;
    role: Role;
}
declare module 'express-serve-static-core' {
    interface Request {
        requestId?: string;
        user?: IAuthenticatedUser;
    }
}
//# sourceMappingURL=type.d.ts.map