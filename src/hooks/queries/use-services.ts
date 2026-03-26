import { useQuery } from '@tanstack/react-query';
import { getServicesApi } from '@/api/services.api';

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: getServicesApi,
  });
};
