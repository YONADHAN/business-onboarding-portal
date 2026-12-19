export const REVIEWER_QUERY_KEYS = {
  ALL: ['reviewer'] as const,
  APPLICATIONS: (page: number) => ['reviewer', 'applications', page] as const,
  APPLICATION: (id: string) => ['reviewer', 'application', id] as const,
};
