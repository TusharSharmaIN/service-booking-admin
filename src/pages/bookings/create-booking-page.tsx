import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCreateBooking } from '@/hooks/mutations/use-create-booking';
import { useServices } from '@/hooks/queries/use-services';

const bookingSchema = z.object({
  serviceId: z.string().min(1, 'Service is required'),
  scheduledAt: z.string().min(1, 'Date and time are required'),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function CreateBookingPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const serviceIdParam = searchParams.get('serviceId');
  
  const { data: services, isLoading: servicesLoading } = useServices();
  const createBooking = useCreateBooking();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceId: serviceIdParam || '',
      scheduledAt: '',
      notes: '',
    },
  });

  const watchedServiceId = useWatch({
    control: form.control,
    name: 'serviceId',
  });

  const onSubmit = (data: BookingFormValues) => {
    // Format ISO string for backend
    const scheduledAt = new Date(data.scheduledAt).toISOString();
    createBooking.mutate({ ...data, scheduledAt });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <PageHeader
        title="New Booking"
        description="Schedule a new appointment"
        action={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        }
      />

      <Card>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4 pt-6">
            <div className="space-y-2">
              <Label htmlFor="serviceId">Service</Label>
              <Select
                disabled={servicesLoading || !!serviceIdParam}
                onValueChange={(value) => form.setValue('serviceId', value!)}
                value={watchedServiceId}
              >
                <SelectTrigger>
                  <SelectValue>
                    {(() => {
                      const selected = services?.find(s => s.id === watchedServiceId);
                      if (selected) return `${selected.name} (₹${selected.price})`;
                      return servicesLoading ? "Loading services..." : "Select a service";
                    })()}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {services?.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.name} (₹{service.price})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.serviceId && (
                <p className="text-sm text-red-500">{form.formState.errors.serviceId.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="scheduledAt">Schedule At</Label>
              <input
                id="scheduledAt"
                type="datetime-local"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                {...form.register('scheduledAt')}
              />
              {form.formState.errors.scheduledAt && (
                <p className="text-sm text-red-500">{form.formState.errors.scheduledAt.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any special instructions or notes..."
                className="min-h-[100px]"
                {...form.register('notes')}
              />
              {form.formState.errors.notes && (
                <p className="text-sm text-red-500">{form.formState.errors.notes.message}</p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between border-t py-4">
            <Button variant="outline" type="button" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button type="submit" disabled={createBooking.isPending}>
              {createBooking.isPending ? 'Scheduling...' : 'Confirm Booking'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
