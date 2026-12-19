import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../shared/constants/constants.js';
import { CustomError } from '../../shared/error/customErrorHandler.js';
export function assertApplicationFound(application) {
    if (!application) {
        throw new CustomError(ERROR_MESSAGES.APPLICATION_NOT_FOUND, HTTP_STATUS_CODE.NOT_FOUND);
    }
}
export const assertApplicationOwner = (application, userUUID) => {
    if (application.userUUID !== userUUID) {
        throw new CustomError(ERROR_MESSAGES.APPLICATION_ACCESS_DENIED, HTTP_STATUS_CODE.FORBIDDEN);
    }
};
//# sourceMappingURL=application_access_policy.js.map