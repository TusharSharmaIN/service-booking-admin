import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, CalendarPlus, Clock, IndianRupee } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StatusBadge } from '@/components/shared/status-badge';
import { useService } from '@/hooks/queries/use-service';
import { LoadingSkeleton } from '@/components/shared/loading-skeleton';
import { ErrorState } from '@/components/shared/error-state';

export function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: service, isLoading, isError, refetch } = useService(id || '');

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-20 w-full bg-muted animate-pulse rounded-md" />
        <LoadingSkeleton rows={10} />
      </div>
    );
  }

  if (isError || !service) {
    return <ErrorState onRetry={refetch} />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <PageHeader
        title={service.name}
        description="Detailed information about this service"
        action={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        }
      />

      <div className="grid gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-bold">Service Overview</CardTitle>
            <StatusBadge status={service.isActive} />
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <p className="text-muted-foreground whitespace-pre-wrap">
              {service.description}
            </p>

            <Separator />

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-full text-primary">
                  <IndianRupee className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="font-semibold text-lg">₹{service.price.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-full text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-semibold text-lg">{service.duration} minutes</p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex justify-end gap-3 pt-4">
              <Button size="lg" render={
                <Link to={`/bookings/create?serviceId=${service.id}`}>
                  <CalendarPlus className="mr-2 h-4 w-4" />
                  Create Booking
                </Link>
              } />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
