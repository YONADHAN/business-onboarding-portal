import type { IApplicationEntity } from '../models/application_entity.js';
export declare function assertApplicationFound(application: IApplicationEntity | null): asserts application is IApplicationEntity;
export declare const assertApplicationOwner: (application: IApplicationEntity, userUUID: string) => void;
//# sourceMappingURL=application_access_policy.d.ts.map