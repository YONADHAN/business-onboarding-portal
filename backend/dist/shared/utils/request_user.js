import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../constants/constants.js';
import { CustomError } from '../error/customErrorHandler.js';
export const getAuthenticatedUser = (req) => {
    if (!req.user) {
        throw new CustomError(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS_CODE.UNAUTHORIZED);
    }
    return req.user;
};
//# sourceMappingURL=request_user.js.map