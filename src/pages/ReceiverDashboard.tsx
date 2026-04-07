import { useAuth } from '@/lib/auth-context';
import { useConsignments } from '@/lib/consignment-context';
import { TimeSlot } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import StatusBadge from '@/components/StatusBadge';
import AiInsights from '@/components/AiInsights';
import { Bell, Inbox, Package } from 'lucide-react';

const ReceiverDashboard = () => {
  const { user } = useAuth();
  const { consignments, notifications, updateSlot, markNotificationRead } = useConsignments();
  const { toast } = useToast();

  // Show all consignments for demo
  const myDeliveries = consignments;
  const myNotifications = notifications;

  const handleSlotChange = (id: string, slot: string) => {
    updateSlot(id, slot as TimeSlot);
    toast({ title: 'Time Slot Updated', description: `Delivery slot changed to ${slot}` });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 gradient-primary rounded-xl flex items-center justify-center">
            <Inbox className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Receiver Dashboard</h1>
            <p className="text-sm text-muted-foreground">Manage your incoming deliveries</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Incoming Deliveries */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" /> Incoming Deliveries
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Tracking ID</TableHead>
                        <TableHead>From</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Time Slot</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {myDeliveries.map(d => (
                        <TableRow key={d.id}>
                          <TableCell className="font-mono text-sm">{d.trackingId}</TableCell>
                          <TableCell>{d.senderName}</TableCell>
                          <TableCell className="max-w-32 truncate">{d.description}</TableCell>
                          <TableCell><StatusBadge status={d.status} /></TableCell>
                          <TableCell>{d.currentSlot}</TableCell>
                          <TableCell>
                            {(d.status === 'booked' || d.status === 'in_transit') ? (
                              <Select value={d.currentSlot} onValueChange={(v) => handleSlotChange(d.id, v)}>
                                <SelectTrigger className="w-32 h-8 text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="10AM-1PM">10AM-1PM</SelectItem>
                                  <SelectItem value="1PM-4PM">1PM-4PM</SelectItem>
                                  <SelectItem value="4PM-7PM">4PM-7PM</SelectItem>
                                </SelectContent>
                              </Select>
                            ) : (
                              <span className="text-xs text-muted-foreground">—</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* AI Insights for top delivery */}
            {myDeliveries[0] && (
              <AiInsights suggestedSlot={myDeliveries[0].aiSuggestedSlot} successProbability={myDeliveries[0].aiSuccessProbability} />
            )}
          </div>

          {/* Notifications */}
          <div>
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Notifications
                  {myNotifications.filter(n => !n.read).length > 0 && (
                    <span className="text-xs gradient-primary text-primary-foreground px-2 py-0.5 rounded-full">
                      {myNotifications.filter(n => !n.read).length} new
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {myNotifications.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-6">No notifications</p>
                ) : (
                  myNotifications.map(n => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-lg border text-sm transition-colors cursor-pointer ${n.read ? 'bg-background' : 'bg-primary/5 border-primary/20'}`}
                      onClick={() => markNotificationRead(n.id)}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${n.type === 'sms' ? 'bg-info/10 text-info' : 'bg-accent/10 text-accent'}`}>
                          {n.type.toUpperCase()}
                        </span>
                        {!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                      </div>
                      <p className="text-foreground">{n.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiverDashboard;
