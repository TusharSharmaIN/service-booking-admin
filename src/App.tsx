import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/app-layout';
import { LoginPage } from '@/pages/auth/login-page';
import { ServicesPage } from '@/pages/services/services-page';
import { ServiceDetailPage } from '@/pages/services/service-detail-page';
import { CreateServicePage } from '@/pages/services/create-service-page';
import { BookingsPage } from '@/pages/bookings/bookings-page';
import { CreateBookingPage } from '@/pages/bookings/create-booking-page';
import { ProtectedRoute } from '@/components/layout/protected-route';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/services" replace /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'services/create', element: <CreateServicePage /> },
      { path: 'services/:id', element: <ServiceDetailPage /> },
      { path: 'bookings', element: <BookingsPage /> },
      { path: 'bookings/create', element: <CreateBookingPage /> },
    ],
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
