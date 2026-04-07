import { useAuth } from '@/lib/auth-context';
import { useConsignments } from '@/lib/consignment-context';
import { DeliveryStatus } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import StatusBadge from '@/components/StatusBadge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Shield, Truck, BarChart3, Brain, MapPin } from 'lucide-react';

const PIE_COLORS = ['hsl(217, 91%, 60%)', 'hsl(38, 92%, 50%)', 'hsl(25, 95%, 53%)', 'hsl(142, 71%, 45%)', 'hsl(0, 84%, 60%)'];

const AdminDashboard = () => {
  const { user } = useAuth();
  const { consignments, updateStatus } = useConsignments();
  const { toast } = useToast();

  const isPostman = user?.role === 'postman';

  const handleStatusChange = (id: string, status: string) => {
    updateStatus(id, status as DeliveryStatus);
    toast({ title: 'Status Updated', description: `Delivery marked as ${status.replace('_', ' ')}` });
  };

  // Chart data
  const slotData = [
    { slot: '10AM-1PM', count: consignments.filter(c => c.currentSlot === '10AM-1PM').length, success: consignments.filter(c => c.currentSlot === '10AM-1PM' && c.status === 'delivered').length },
    { slot: '1PM-4PM', count: consignments.filter(c => c.currentSlot === '1PM-4PM').length, success: consignments.filter(c => c.currentSlot === '1PM-4PM' && c.status === 'delivered').length },
    { slot: '4PM-7PM', count: consignments.filter(c => c.currentSlot === '4PM-7PM').length, success: consignments.filter(c => c.currentSlot === '4PM-7PM' && c.status === 'delivered').length },
  ];

  const statusData = [
    { name: 'Booked', value: consignments.filter(c => c.status === 'booked').length },
    { name: 'In Transit', value: consignments.filter(c => c.status === 'in_transit').length },
    { name: 'Out for Delivery', value: consignments.filter(c => c.status === 'out_for_delivery').length },
    { name: 'Delivered', value: consignments.filter(c => c.status === 'delivered').length },
    { name: 'Failed', value: consignments.filter(c => c.status === 'failed').length },
  ].filter(d => d.value > 0);

  const avgProbability = consignments.length ? Math.round(consignments.reduce((s, c) => s + c.aiSuccessProbability, 0) / consignments.length) : 0;

  // Postman optimized schedule
  const todayDeliveries = consignments
    .filter(c => c.status !== 'delivered' && c.status !== 'failed')
    .sort((a, b) => {
      const order = { '10AM-1PM': 0, '1PM-4PM': 1, '4PM-7PM': 2 };
      return order[a.currentSlot] - order[b.currentSlot];
    });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 gradient-primary rounded-xl flex items-center justify-center">
            {isPostman ? <Truck className="h-5 w-5 text-primary-foreground" /> : <Shield className="h-5 w-5 text-primary-foreground" />}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{isPostman ? 'Postman Dashboard' : 'Admin Dashboard'}</h1>
            <p className="text-sm text-muted-foreground">{isPostman ? 'Optimized delivery schedule' : 'Manage all deliveries & analytics'}</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total', value: consignments.length, color: 'text-foreground' },
            { label: 'Delivered', value: consignments.filter(c => c.status === 'delivered').length, color: 'text-success' },
            { label: 'In Transit', value: consignments.filter(c => c.status === 'in_transit').length, color: 'text-warning' },
            { label: 'Failed', value: consignments.filter(c => c.status === 'failed').length, color: 'text-destructive' },
            { label: 'AI Avg Success', value: `${avgProbability}%`, color: 'text-primary' },
          ].map(s => (
            <Card key={s.label} className="shadow-card">
              <CardContent className="p-4 text-center">
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        {!isPostman && (
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" /> Deliveries by Time Slot
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={slotData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="slot" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Total" />
                    <Bar dataKey="success" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} name="Delivered" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" /> Status Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={statusData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`} fontSize={11}>
                      {statusData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Postman: Optimized Schedule */}
        {isPostman && (
          <Card className="shadow-card mb-8 border-primary/20">
            <div className="h-1 gradient-primary" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" /> AI-Optimized Delivery Schedule (Today)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {todayDeliveries.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No pending deliveries 🎉</p>
              ) : (
                <div className="space-y-3">
                  {todayDeliveries.map((d, i) => (
                    <div key={d.id} className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:shadow-card transition-shadow">
                      <span className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground">{d.receiverName}</p>
                        <p className="text-sm text-muted-foreground truncate">{d.receiverAddress}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Slot</p>
                        <p className="font-medium text-sm text-foreground">{d.currentSlot}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Success</p>
                        <p className={`font-bold text-sm ${d.aiSuccessProbability >= 85 ? 'text-success' : 'text-warning'}`}>{d.aiSuccessProbability}%</p>
                      </div>
                      <StatusBadge status={d.status} />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* All Consignments Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>All Consignments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tracking ID</TableHead>
                    <TableHead>Sender</TableHead>
                    <TableHead>Receiver</TableHead>
                    <TableHead>Slot</TableHead>
                    <TableHead>AI %</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Update</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consignments.map(c => (
                    <TableRow key={c.id}>
                      <TableCell className="font-mono text-sm">{c.trackingId}</TableCell>
                      <TableCell>{c.senderName}</TableCell>
                      <TableCell>{c.receiverName}</TableCell>
                      <TableCell>{c.currentSlot}</TableCell>
                      <TableCell>
                        <span className={c.aiSuccessProbability >= 85 ? 'text-success font-semibold' : c.aiSuccessProbability >= 70 ? 'text-warning font-semibold' : 'text-destructive font-semibold'}>
                          {c.aiSuccessProbability}%
                        </span>
                      </TableCell>
                      <TableCell><StatusBadge status={c.status} /></TableCell>
                      <TableCell>
                        <Select value={c.status} onValueChange={(v) => handleStatusChange(c.id, v)}>
                          <SelectTrigger className="w-36 h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="booked">Booked</SelectItem>
                            <SelectItem value="in_transit">In Transit</SelectItem>
                            <SelectItem value="out_for_delivery">Out for Delivery</SelectItem>
                            <SelectItem value="delivered">Delivered</SelectItem>
                            <SelectItem value="failed">Failed</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
