import { useQuery } from '@tanstack/react-query';
import { getAllBookingsApi } from '@/api/bookings.api';

export const useBookings = () => {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: getAllBookingsApi,
  });
};
