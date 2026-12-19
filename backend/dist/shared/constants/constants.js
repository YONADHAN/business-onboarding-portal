export const MAX_DOCUMENT_SIZE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_DOCUMENT_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
export const DOCUMENT_FIELD_NAME = 'document';
export const BUSINESS_APPLICATION_DOCUMENT_FOLDER = 'business_applications';
export const DOCUMENT_MIME_TYPES = {
    PDF: 'application/pdf',
    JPEG: 'image/jpeg',
    PNG: 'image/png',
};
export const AI_REVIEW_MAX_ATTEMPTS = 2;
export const AI_REVIEW_STALE_CLAIM_MS = 5 * 60 * 1000;
export const AI_REVIEW_WORKER_BATCH_SIZE = 3;
export const AI_REVIEW_MAX_TEXT_LENGTH = 15000;
export const AI_REVIEW_MIN_TEXT_CHARACTERS = 50;
export const AI_REVIEW_MAX_IMAGE_BYTES = 4 * 1024 * 1024;
export const AI_REVIEW_EXPIRY_WARNING_DAYS = 30;
export const AI_REVIEW_MAX_COMPLETION_TOKENS = 2000;
export const AI_REVIEW_SUMMARY_MAX_LENGTH = 300;
export const AI_REVIEW_NO_MODEL = 'none';
export const AI_REVIEW_MOCK_MODEL = 'mock';
export const AI_REVIEW_ERROR_REASONS = {
    RATE_LIMITED: 'AI rate limited',
    AUTH_FAILED: 'AI auth failed',
    MODEL_UNAVAILABLE: 'AI model unavailable, check GROQ_*_MODEL',
    TIMEOUT: 'AI timeout',
    SERVICE_ERROR: 'AI service error',
    INVALID_OUTPUT: 'AI returned invalid output',
    DOCUMENT_DOWNLOAD_FAILED: 'Document could not be downloaded',
    DOCUMENT_TOO_LARGE: 'Document exceeds the 5MB limit',
    UNSUPPORTED_DOCUMENT: 'Document type is not supported',
};
export const AI_REVIEW_ISSUE_CODES = {
    REGISTRATION_EXPIRED: 'REGISTRATION_EXPIRED',
    REGISTRATION_EXPIRING_SOON: 'REGISTRATION_EXPIRING_SOON',
    DOCUMENT_MISSING: 'DOCUMENT_MISSING',
    UNSUPPORTED_DOCUMENT_TYPE: 'UNSUPPORTED_DOCUMENT_TYPE',
    SCANNED_PDF_NO_TEXT: 'SCANNED_PDF_NO_TEXT',
    PDF_UNREADABLE: 'PDF_UNREADABLE',
    IMAGE_TOO_LARGE: 'IMAGE_TOO_LARGE',
    AI_REVIEW_FAILED: 'AI_REVIEW_FAILED',
};
export const APP_NAME = 'Bussness document verifier';
export const HTTP_STATUS_CODE = {
    OK: 200,
    CREATED: 201,
    ACCEPTED: 202,
    NO_CONTENT: 204,
    GONE: 410,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    PAYMENT_REQUIRED: 402,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    METHOD_NOT_ALLOWED: 405,
    CONFLICT: 409,
    PAYLOAD_TOO_LARGE: 413,
    UNSUPPORTED_MEDIA_TYPE: 415,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_SERVER_ERROR: 500,
    NOT_IMPLEMENTED: 501,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503,
    GATEWAY_TIMEOUT: 504,
};
export const SUCCESS_MESSAGES = {
    USER_REGISTERED: 'User registered successfully',
    OTP_SENT: 'OTP sent successfully',
    OTP_VERIFIED: 'OTP verified successfully',
    USER_LOGGED_IN: 'User logged in successfully',
    TOKEN_REFRESHED: 'Token refreshed successfully',
    USER_LOGGED_OUT: 'User logged out successfully',
    DOCUMENT_FETCHED: 'Successfully fetched document',
    APPLICATION_CREATED: 'Application draft saved successfully',
    APPLICATION_UPDATED: 'Application draft updated successfully',
    APPLICATION_SUBMITTED: 'Application submitted successfully',
    APPLICATION_FETCHED: 'Application fetched successfully',
    REVIEWER_APPLICATIONS_FETCHED: 'Applications fetched successfully',
    AI_REVIEW_RETRY_STARTED: 'AI review restarted',
    APPLICATION_APPROVED: 'Application approved',
    APPLICATION_REJECTED: 'Application rejected',
};
export const ERROR_MESSAGES = {
    INVALID_OTP: 'Invalid OTP',
    EMAIL_REQUIRED: 'Email is required',
    EMAIL_NOT_VERIFIED: "Email not verified",
    EMAIL_AND_OTP_REQUIRED: 'Email and OTP are required',
    OTP_EXPIRED: 'OTP expired.',
    OTP_ALREADY_SENT: 'OTP already send',
    CREDENTIALS_NOT_SEND: 'Credentials not found',
    OTP_ABSENT: 'otp not present',
    OTP_NOT_MATCH: 'otp not match',
    PASSWORD_NOT_MATCH: 'confirm password and password are not matching.',
    PASSWORD_IS_WRONG: "Password is wrong",
    USER_ALREADY_EXISTS: 'User already exists.',
    USER_NOT_FOUND: 'User not found',
    INVALID_ROLE: 'Invalid role',
    ACCESS_TOKEN_NOT_FOUND: 'Access token is not found.',
    INVALID_ACCESS_TOKEN: 'Invalid access token.',
    CLOUDINARY_UPLOAD_FAILED: 'Cloudinary upload failure',
    REFRESH_TOKEN_MISSING: 'Refresh token missing',
    INVALID_REFRESH_TOKEN: 'Invalid refresh token',
    UNAUTHORIZED: 'Unauthorized',
    INVALID_STORED_FILE_NAME: 'Invalid stored file name',
    FAILED_TO_SEND_OTP_EMAIL: 'Failed to send OTP email',
    FORBIDDEN: 'You do not have permission to perform this action',
    APPLICATION_NOT_FOUND: 'Application not found',
    APPLICATION_ACCESS_DENIED: 'You do not have access to this application',
    APPLICATION_ALREADY_EXISTS: 'You already have an application',
    APPLICATION_NOT_EDITABLE: 'Application has already been submitted and can no longer be changed',
    APPLICATION_INCOMPLETE: 'Application is missing required fields',
    APPLICATION_DOCUMENT_REQUIRED: 'A business document is required before submitting',
    INVALID_STATUS_TRANSITION: 'Invalid application status change',
    INVALID_DOCUMENT_TYPE: 'Only PDF, JPG or PNG files are allowed',
    DOCUMENT_TOO_LARGE: 'Document must be 5MB or smaller',
    DECISION_NOT_ALLOWED: 'Application must be AI reviewed before a decision',
    DECISION_ALREADY_FINAL: 'Application already has a final decision and cannot be changed',
    DECISION_NOTE_REQUIRED: 'A note of at least 5 characters is required to reject an application',
    DECISION_CONFLICT: 'Application was changed by someone else. Reload and try again',
    AI_REVIEW_RETRY_NOT_ALLOWED: 'AI review can only be retried for submitted or AI failed applications',
};
export const CounterRepositoryKey = {
    USER: "USER",
    BUSINESS: 'BUSINESS',
    REVIEWER: 'REVIEWER',
    APPLICATION: 'APPLICATION',
    AI_REVIEW: 'AI_REVIEW',
};
//# sourceMappingURL=constants.js.map