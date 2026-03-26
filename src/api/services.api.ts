import { apiClient } from '@/lib/axios';
import type { ApiResponse } from '@/types/api.types';
import type { Service, CreateServicePayload } from '@/types/service.types';

export const getServicesApi = async (): Promise<Service[]> => {
  const { data } = await apiClient.get<ApiResponse<Service[]>>('/api/services');
  return data.data;
};

export const getServiceApi = async (id: string): Promise<Service> => {
  const { data } = await apiClient.get<ApiResponse<Service>>(`/api/services/${id}`);
  return data.data;
};

export const createServiceApi = async (payload: CreateServicePayload): Promise<Service> => {
  const { data } = await apiClient.post<ApiResponse<Service>>('/api/services', payload);
  return data.data;
};
