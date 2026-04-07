import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useConsignments } from '@/lib/consignment-context';
import { TimeSlot } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import TimeSlotPicker from '@/components/TimeSlotPicker';
import AiInsights from '@/components/AiInsights';
import StatusBadge from '@/components/StatusBadge';
import { Package, Plus, BarChart3, Send } from 'lucide-react';

const SenderDashboard = () => {
  const { user } = useAuth();
  const { consignments, addConsignment, getAiSuggestion } = useConsignments();
  const { toast } = useToast();
  const [slot, setSlot] = useState<TimeSlot>('10AM-1PM');
  const [aiData, setAiData] = useState(getAiSuggestion());

  const [form, setForm] = useState({
    receiverName: '', receiverAddress: '', receiverPhone: '', receiverEmail: '',
    weight: '', description: '',
  });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.receiverName || !form.receiverAddress) {
      toast({ title: 'Error', description: 'Please fill required fields', variant: 'destructive' });
      return;
    }
    addConsignment({
      senderId: user?.id || '',
      senderName: user?.name || '',
      senderAddress: user?.address || 'N/A',
      receiverId: `r${Date.now()}`,
      receiverName: form.receiverName,
      receiverAddress: form.receiverAddress,
      receiverPhone: form.receiverPhone,
      receiverEmail: form.receiverEmail,
      weight: parseFloat(form.weight) || 0,
      description: form.description,
      preferredSlot: slot,
      currentSlot: slot,
      createdAt: new Date().toISOString().split('T')[0],
      estimatedDelivery: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    });
    toast({ title: 'Consignment Booked!', description: 'Receiver will be notified via email & SMS.' });
    setForm({ receiverName: '', receiverAddress: '', receiverPhone: '', receiverEmail: '', weight: '', description: '' });
    setAiData(getAiSuggestion());
  };

  const myConsignments = consignments.filter(c => c.senderId === user?.id || c.senderName === user?.name);
  const allConsignments = consignments;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 gradient-primary rounded-xl flex items-center justify-center">
            <Send className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Sender Dashboard</h1>
            <p className="text-sm text-muted-foreground">Book consignments & track deliveries</p>
          </div>
        </div>

        <Tabs defaultValue="book" className="space-y-6">
          <TabsList className="grid grid-cols-3 w-full max-w-md">
            <TabsTrigger value="book"><Plus className="h-4 w-4 mr-1" /> Book</TabsTrigger>
            <TabsTrigger value="tracking"><Package className="h-4 w-4 mr-1" /> Track</TabsTrigger>
            <TabsTrigger value="analytics"><BarChart3 className="h-4 w-4 mr-1" /> Stats</TabsTrigger>
          </TabsList>

          <TabsContent value="book">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>New Consignment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleBook} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Receiver Name *</label>
                          <Input value={form.receiverName} onChange={e => setForm(f => ({ ...f, receiverName: e.target.value }))} placeholder="Full name" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Phone</label>
                          <Input value={form.receiverPhone} onChange={e => setForm(f => ({ ...f, receiverPhone: e.target.value }))} placeholder="+91 XXXXX XXXXX" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Receiver Address *</label>
                        <Textarea value={form.receiverAddress} onChange={e => setForm(f => ({ ...f, receiverAddress: e.target.value }))} placeholder="Full address with PIN code" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Email</label>
                          <Input value={form.receiverEmail} onChange={e => setForm(f => ({ ...f, receiverEmail: e.target.value }))} placeholder="receiver@email.com" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Weight (kg)</label>
                          <Input type="number" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} placeholder="0.0" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Package contents" />
                      </div>
                      <TimeSlotPicker value={slot} onChange={setSlot} aiSuggested={aiData.slot} />
                      <Button type="submit" variant="hero" size="lg" className="w-full">
                        <Package className="h-5 w-5 mr-2" /> Book Consignment
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
              <div>
                <AiInsights suggestedSlot={aiData.slot} successProbability={aiData.probability} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tracking">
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
                        <TableHead>Receiver</TableHead>
                        <TableHead>Slot</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>AI Success %</TableHead>
                        <TableHead>Est. Delivery</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allConsignments.map(c => (
                        <TableRow key={c.id}>
                          <TableCell className="font-mono text-sm">{c.trackingId}</TableCell>
                          <TableCell>{c.receiverName}</TableCell>
                          <TableCell>{c.currentSlot}</TableCell>
                          <TableCell><StatusBadge status={c.status} /></TableCell>
                          <TableCell>
                            <span className={c.aiSuccessProbability >= 85 ? 'text-success font-semibold' : c.aiSuccessProbability >= 70 ? 'text-warning font-semibold' : 'text-destructive font-semibold'}>
                              {c.aiSuccessProbability}%
                            </span>
                          </TableCell>
                          <TableCell>{c.estimatedDelivery}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Booked', value: allConsignments.length, color: 'text-info' },
                { label: 'Delivered', value: allConsignments.filter(c => c.status === 'delivered').length, color: 'text-success' },
                { label: 'In Transit', value: allConsignments.filter(c => c.status === 'in_transit' || c.status === 'out_for_delivery').length, color: 'text-warning' },
                { label: 'Failed', value: allConsignments.filter(c => c.status === 'failed').length, color: 'text-destructive' },
              ].map(s => (
                <Card key={s.label} className="shadow-card">
                  <CardContent className="p-6 text-center">
                    <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SenderDashboard;
