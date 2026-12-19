import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { BusinessApplicationResponse } from '@/contracts/business_application/business_application.response';
import { BUSINESS_APPLICATION_QUERY_KEYS } from '@/hooks/business_application/business_application_query_keys';
import { businessApplicationService } from '@/services/business_application.service';
import { notifyError, notifySuccess } from '@/utils/toast.utils';

export const useSubmitApplication = () => {
  const queryClient = useQueryClient();

  return useMutation<BusinessApplicationResponse, Error, string>({
    mutationFn: (payload) => businessApplicationService.submit(payload),
    onSuccess: async () => {
      notifySuccess('Application submitted');
      await queryClient.invalidateQueries({ queryKey: BUSINESS_APPLICATION_QUERY_KEYS.ME });
    },
    onError: (err) => {
      notifyError(err);
    },
  });
};
