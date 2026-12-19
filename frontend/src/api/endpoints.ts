export const ENDPOINTS = {
  AUTH: {
    SEND_OTP: '/auth/send-otp',
    VERIFY_OTP: '/auth/verify-otp',
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  BUSINESS_APPLICATION: {
    BASE: '/business-applications',
    ME: '/business-applications/me',
    BY_ID: (id: string) => `/business-applications/${encodeURIComponent(id)}`,
    SUBMIT: (id: string) => `/business-applications/${encodeURIComponent(id)}/submit`,
  },
  REVIEWER: {
    APPLICATIONS: '/reviewer/applications',
    APPLICATION_BY_ID: (id: string) => `/reviewer/applications/${encodeURIComponent(id)}`,
    RETRY_AI_REVIEW: (id: string) => `/reviewer/applications/${encodeURIComponent(id)}/retry-ai`,
    DECISION: (id: string) => `/reviewer/applications/${encodeURIComponent(id)}/decision`,
  },
} as const;

export const AUTH_ENDPOINTS: readonly string[] = Object.values(ENDPOINTS.AUTH);
