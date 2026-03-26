import { useQuery } from '@tanstack/react-query';
import { getServiceApi } from '@/api/services.api';

export const useService = (id: string) => {
  return useQuery({
    queryKey: ['services', id],
    queryFn: () => getServiceApi(id),
    enabled: !!id,
  });
};
