import { apiClient } from '@/lib/axios';
import type { ApiResponse } from '@/types/api.types';
import type { AuthResponse, LoginPayload } from '@/types/auth.types';

export const loginApi = async (payload: LoginPayload): Promise<AuthResponse> => {
  const { data } = await apiClient.post<ApiResponse<AuthResponse>>('/api/auth/login', payload);
  if (!data.success) {
    throw new Error(data.message || 'Login failed');
  }
  return data.data;
};
