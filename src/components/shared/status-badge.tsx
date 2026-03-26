import { Badge } from '@/components/ui/badge';
import type { BookingStatus } from '@/types/booking.types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: BookingStatus | boolean;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  if (typeof status === 'boolean') {
    return (
      <Badge
        variant={status ? 'default' : 'secondary'}
        className={cn(
          status ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600',
          'text-white',
          className
        )}
      >
        {status ? 'Active' : 'Inactive'}
      </Badge>
    );
  }

  const statusMap: Record<BookingStatus, { label: string; variant: "outline" | "default" | "destructive" | "secondary"; className: string }> = {
    PENDING: { label: 'Pending', variant: 'outline', className: 'text-amber-600 border-amber-600' },
    CONFIRMED: { label: 'Confirmed', variant: 'default', className: 'bg-green-500 hover:bg-green-600 text-white' },
    CANCELLED: { label: 'Cancelled', variant: 'destructive', className: 'bg-red-500 hover:bg-red-600 text-white' },
    COMPLETED: { label: 'Completed', variant: 'secondary', className: 'bg-blue-500 hover:bg-blue-600 text-white' },
  };

  const config = statusMap[status];

  return (
    <Badge variant={config.variant} className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}
