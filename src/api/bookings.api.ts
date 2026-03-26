import { apiClient } from '@/lib/axios';
import type { ApiResponse } from '@/types/api.types';
import type { Booking, CreateBookingPayload } from '@/types/booking.types';

export const getAllBookingsApi = async (): Promise<Booking[]> => {
  const { data } = await apiClient.get<ApiResponse<Booking[]>>('/api/bookings');
  return data.data;
};

export const getMyBookingsApi = async (): Promise<Booking[]> => {
  const { data } = await apiClient.get<ApiResponse<Booking[]>>('/api/bookings/my');
  return data.data;
};

export const createBookingApi = async (payload: CreateBookingPayload): Promise<Booking> => {
  const { data } = await apiClient.post<ApiResponse<Booking>>('/api/bookings', payload);
  return data.data;
};
