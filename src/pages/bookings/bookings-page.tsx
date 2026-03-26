import { Link } from 'react-router-dom';
import { Plus, Calendar } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { DataTable, type Column } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { useBookings } from '@/hooks/queries/use-bookings';
import { formatDate } from '@/lib/utils';
import type { Booking } from '@/types/booking.types';

export function BookingsPage() {
  const { data: bookings, isLoading, isError, refetch } = useBookings();

  const columns: Column<Booking>[] = [
    {
      header: 'Service',
      key: 'service',
      render: (booking) => (
        <div className="flex flex-col">
          <span className="font-medium">{booking.service.name}</span>
          <span className="text-xs text-muted-foreground">{booking.service.duration} min</span>
        </div>
      ),
    },
    {
      header: 'Customer',
      key: 'user',
      render: (booking) => (
        <div className="flex flex-col">
          <span className="font-medium">{booking.user.name}</span>
          <span className="text-xs text-muted-foreground">{booking.user.email}</span>
        </div>
      ),
    },
    {
      header: 'Scheduled At',
      key: 'scheduledAt',
      render: (booking) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>{formatDate(booking.scheduledAt, "MMM d, yyyy h:mm a")}</span>
        </div>
      ),
    },
    {
      header: 'Status',
      key: 'status',
      render: (booking) => <StatusBadge status={booking.status} />,
    },
    {
      header: 'Notes',
      key: 'notes',
      render: (booking) => (
        <span className="text-sm text-muted-foreground truncate max-w-[200px] block">
          {booking.notes || '-'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bookings"
        description="Monitor and manage all customer appointments"
        action={
          <Button render={
            <Link to="/bookings/create">
              <Plus className="mr-2 h-4 w-4" />
              New Booking
            </Link>
          } />
        }
      />

      <DataTable
        columns={columns}
        data={bookings}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        emptyMessage="No bookings found. Click 'New Booking' to schedule one."
      />
    </div>
  );
}
