import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { ApplicationStatus } from '@/contracts/business_application/business_application.response';
import { REVIEWER_QUERY_KEYS } from '@/hooks/reviewer/reviewer_query_keys';
import { reviewerService } from '@/services/reviewer.service';
import { isAiReviewPending, REVIEWER_PAGE_SIZE, REVIEWER_POLL_INTERVAL_MS } from '@/utils/reviewer.utils';

export const useReviewerApplications = (page: number, status: ApplicationStatus | null) =>
  useQuery({
    queryKey: REVIEWER_QUERY_KEYS.APPLICATIONS(status ?? 'all', page),
    queryFn: async () =>
      (
        await reviewerService.listApplications({
          page,
          limit: REVIEWER_PAGE_SIZE,
          ...(status ? { status } : {}),
        })
      ).data,
    placeholderData: keepPreviousData,
    refetchInterval: (query) =>
      query.state.data?.items.some((item) => isAiReviewPending(item.status)) ? REVIEWER_POLL_INTERVAL_MS : false,
  });
