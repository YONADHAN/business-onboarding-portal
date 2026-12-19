export const Role = {
  BUSINESS: 'business',
  REVIEWER: 'reviewer',
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export interface AuthUser {
  name: string;
  userUUID: string;
  email: string;
  role: Role;
}
