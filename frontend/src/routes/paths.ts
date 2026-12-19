import { Role } from '@/types/auth';

export const PATHS = {
  LOGIN: '/login',
  REGISTER: '/register',
  REVIEWER_LOGIN: '/reviewer/login',
  BUSINESS_APPLICATION: '/business/application',
  BUSINESS_APPLICATION_REVIEW: '/business/application/review',
  BUSINESS_APPLICATION_SUBMITTED: '/business/application/submitted',
  REVIEWER_DASHBOARD: '/reviewer/dashboard',
  REVIEWER_APPLICATION_DETAIL: '/reviewer/applications/:id',
} as const;

export const ROLE_HOME: Record<Role, string> = {
  [Role.BUSINESS]: PATHS.BUSINESS_APPLICATION,
  [Role.REVIEWER]: PATHS.REVIEWER_DASHBOARD,
};

export const ROLE_LOGIN: Record<Role, string> = {
  [Role.BUSINESS]: PATHS.LOGIN,
  [Role.REVIEWER]: PATHS.REVIEWER_LOGIN,
};

export const buildReviewerApplicationPath = (id: string): string =>
  PATHS.REVIEWER_APPLICATION_DETAIL.replace(':id', encodeURIComponent(id));
