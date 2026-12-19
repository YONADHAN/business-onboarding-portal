import multer from 'multer';
import { CustomError } from '../../shared/error/customErrorHandler.js';
import { logger } from '../../shared/logger/logger.js';
import { ZodError } from 'zod';
import { ERROR_MESSAGES } from '../../shared/constants/constants.js';
export const globalErrorHandler = (err, req, res, next) => {
    const requestId = req.requestId ?? 'unknown';
    logger.error(`[${requestId}] ${err.message} - ${req.method} ${req.originalUrl}\n${err.stack}`);
    if (err instanceof CustomError) {
        return res.status(err.statusCode).json({
            status: 'error',
            message: err.message,
        });
    }
    if (err instanceof ZodError) {
        const validationErrors = err.issues.map((issue) => issue.message);
        return res.status(400).json({
            status: 'error',
            message: validationErrors.join(', '),
        });
    }
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            status: 'error',
            message: err.code === 'LIMIT_FILE_SIZE' ? ERROR_MESSAGES.DOCUMENT_TOO_LARGE : err.message,
        });
    }
    return res.status(500).json({
        status: 'error',
        message: 'Internal Server Error',
    });
};
//# sourceMappingURL=global_error_handler.js.map