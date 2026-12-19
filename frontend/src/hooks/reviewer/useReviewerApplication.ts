import { useQuery } from '@tanstack/react-query';
import { REVIEWER_QUERY_KEYS } from '@/hooks/reviewer/reviewer_query_keys';
import { reviewerService } from '@/services/reviewer.service';
import { isAiReviewPending, REVIEWER_POLL_INTERVAL_MS } from '@/utils/reviewer.utils';

export const useReviewerApplication = (id: string) =>
  useQuery({
    queryKey: REVIEWER_QUERY_KEYS.APPLICATION(id),
    queryFn: async () => (await reviewerService.getApplication(id)).data,
    enabled: id.length > 0,
    refetchInterval: (query) => (isAiReviewPending(query.state.data?.status) ? REVIEWER_POLL_INTERVAL_MS : false),
  });
