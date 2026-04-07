import { DeliveryStatus } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const statusConfig: Record<DeliveryStatus, { label: string; className: string }> = {
  booked: { label: 'Booked', className: 'bg-info/15 text-info border-info/30' },
  in_transit: { label: 'In Transit', className: 'bg-warning/15 text-warning border-warning/30' },
  out_for_delivery: { label: 'Out for Delivery', className: 'bg-accent/15 text-accent border-accent/30' },
  delivered: { label: 'Delivered', className: 'bg-success/15 text-success border-success/30' },
  failed: { label: 'Failed', className: 'bg-destructive/15 text-destructive border-destructive/30' },
};

const StatusBadge = ({ status }: { status: DeliveryStatus }) => {
  const config = statusConfig[status];
  return (
    <Badge variant="outline" className={`${config.className} font-medium`}>
      {config.label}
    </Badge>
  );
};

export default StatusBadge;
