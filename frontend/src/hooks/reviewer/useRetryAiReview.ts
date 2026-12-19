import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { RetryAiReviewResponse } from '@/contracts/reviewer/reviewer.response';
import { REVIEWER_QUERY_KEYS } from '@/hooks/reviewer/reviewer_query_keys';
import { reviewerService } from '@/services/reviewer.service';
import { notifyError, notifySuccess } from '@/utils/toast.utils';

export const useRetryAiReview = () => {
  const queryClient = useQueryClient();

  return useMutation<RetryAiReviewResponse, Error, string>({
    mutationFn: (id) => reviewerService.retryAiReview(id),
    onSuccess: async () => {
      notifySuccess('AI review restarted');
      await queryClient.invalidateQueries({ queryKey: REVIEWER_QUERY_KEYS.ALL });
    },
    onError: (err) => {
      notifyError(err);
    },
  });
};
