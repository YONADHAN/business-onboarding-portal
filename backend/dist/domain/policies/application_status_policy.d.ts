import { ApplicationStatus } from '../../shared/constants/enum.js';
export declare const ALLOWED_STATUS_TRANSITIONS: Readonly<Record<ApplicationStatus, readonly ApplicationStatus[]>>;
export declare const canTransition: (from: ApplicationStatus, to: ApplicationStatus) => boolean;
export declare const assertTransition: (from: ApplicationStatus, to: ApplicationStatus) => void;
export declare const isEditable: (status: ApplicationStatus) => boolean;
export declare const assertEditable: (status: ApplicationStatus) => void;
export declare const getStatusesAllowedToMoveTo: (to: ApplicationStatus) => ApplicationStatus[];
//# sourceMappingURL=application_status_policy.d.ts.map