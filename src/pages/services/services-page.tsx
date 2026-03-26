import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { DataTable, type Column } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { useServices } from '@/hooks/queries/use-services';
import type { Service } from '@/types/service.types';

export function ServicesPage() {
  const { data: services, isLoading, isError, refetch } = useServices();

  const columns: Column<Service>[] = [
    { header: 'Name', key: 'name' },
    {
      header: 'Price',
      key: 'price',
      render: (service) => `₹${service.price.toLocaleString()}`,
    },
    {
      header: 'Duration',
      key: 'duration',
      render: (service) => `${service.duration} min`,
    },
    {
      header: 'Status',
      key: 'isActive',
      render: (service) => <StatusBadge status={service.isActive} />,
    },
    {
      header: 'Actions',
      key: 'actions',
      render: (service) => (
        <Button variant="outline" size="sm" className="h-8 px-3 rounded-md border-primary/20 hover:border-primary/50 hover:bg-primary/5" render={
          <Link to={`/services/${service.id}`}>
            View
          </Link>
        } />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Services"
        description="Manage the services offered by your platform"
        action={
          <Button render={
            <Link to="/services/create">
              <Plus className="mr-2 h-4 w-4" />
              Add Service
            </Link>
          } />
        }
      />

      <DataTable
        columns={columns}
        data={services}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        emptyMessage="No services found. Click 'Add Service' to create one."
      />
    </div>
  );
}
