import { useQuery } from '@tanstack/react-query';
import { BUSINESS_APPLICATION_QUERY_KEYS } from '@/hooks/business_application/business_application_query_keys';
import { businessApplicationService } from '@/services/business_application.service';

export const useMyApplication = () =>
  useQuery({
    queryKey: BUSINESS_APPLICATION_QUERY_KEYS.ME,
    queryFn: async () => (await businessApplicationService.getMine()).data,
  });
