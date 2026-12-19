import type { Role } from '../../../../shared/constants/enum.js';
export interface UserMongoBase {
    userUUID: string;
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=user_mongo_base.d.ts.map