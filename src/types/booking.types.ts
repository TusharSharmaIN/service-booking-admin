import type { Service } from './service.types';
import type { User } from './auth.types';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  scheduledAt: string;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
  service: Service;
  user: Pick<User, 'id' | 'name' | 'email'>;
}

export interface CreateBookingPayload {
  serviceId: string;
  scheduledAt: string;
  notes?: string;
}
