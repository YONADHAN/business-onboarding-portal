export const REVIEWER_QUERY_KEYS = {
  ALL: ['reviewer'] as const,
  APPLICATIONS_ROOT: ['reviewer', 'applications'] as const,
  APPLICATIONS: (status: string, page: number) => ['reviewer', 'applications', status, page] as const,
  APPLICATION: (id: string) => ['reviewer', 'application', id] as const,
};
