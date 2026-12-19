import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { RetryAiReviewResponse } from '@/contracts/reviewer/reviewer.response';
import { REVIEWER_QUERY_KEYS } from '@/hooks/reviewer/reviewer_query_keys';
import { reviewerService } from '@/services/reviewer.service';

export const useRetryAiReview = () => {
  const queryClient = useQueryClient();

  return useMutation<RetryAiReviewResponse, Error, string>({
    mutationFn: (id) => reviewerService.retryAiReview(id),
    onSuccess: async (res) => {
      toast.success(res.message);
      await queryClient.invalidateQueries({ queryKey: REVIEWER_QUERY_KEYS.ALL });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
};
