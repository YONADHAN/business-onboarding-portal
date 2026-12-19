import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ApplicationDecision } from '@/contracts/business_application/business_application.response';
import type { DecideApplicationRequest } from '@/contracts/reviewer/reviewer.request';
import type { DecideApplicationResponse } from '@/contracts/reviewer/reviewer.response';
import { REVIEWER_QUERY_KEYS } from '@/hooks/reviewer/reviewer_query_keys';
import { reviewerService } from '@/services/reviewer.service';
import { notifyError, notifySuccess } from '@/utils/toast.utils';

interface DecideApplicationVariables {
  id: string;
  payload: DecideApplicationRequest;
}

export const useDecideApplication = () => {
  const queryClient = useQueryClient();

  return useMutation<DecideApplicationResponse, Error, DecideApplicationVariables>({
    mutationFn: ({ id, payload }) => reviewerService.decide(id, payload),
    onSuccess: async (res, { id, payload }) => {
      notifySuccess(payload.decision === ApplicationDecision.APPROVED ? 'Application approved' : 'Application rejected');
      queryClient.setQueryData(REVIEWER_QUERY_KEYS.APPLICATION(id), res.data);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: REVIEWER_QUERY_KEYS.APPLICATIONS_ROOT }),
        queryClient.invalidateQueries({ queryKey: REVIEWER_QUERY_KEYS.APPLICATION(id) }),
      ]);
    },
    onError: (err) => {
      notifyError(err);
    },
  });
};
