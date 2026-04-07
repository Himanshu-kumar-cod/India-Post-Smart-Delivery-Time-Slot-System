import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Package, Clock, Brain, Shield, TrendingUp, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';

const features = [
  { icon: Clock, title: 'Smart Time Slots', desc: 'Choose from morning, afternoon, or evening delivery windows that work for you.' },
  { icon: Brain, title: 'AI-Powered Scheduling', desc: 'Our AI predicts the best delivery time based on your past behavior and area data.' },
  { icon: TrendingUp, title: 'Success Prediction', desc: 'Know the delivery success probability before booking your consignment.' },
  { icon: Shield, title: 'Real-Time Tracking', desc: 'Track your parcel status from booking to delivery with live updates.' },
  { icon: Users, title: 'Receiver Flexibility', desc: 'Receivers can modify their preferred time slot before delivery.' },
  { icon: Package, title: 'Optimized Routes', desc: 'Postmen get AI-optimized delivery schedules for maximum efficiency.' },
];

const stats = [
  { value: '98%', label: 'Delivery Success' },
  { value: '2.5M+', label: 'Parcels Delivered' },
  { value: '500+', label: 'Post Offices' },
  { value: '15min', label: 'Avg. Slot Accuracy' },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium">
              <Brain className="h-4 w-4" /> AI-Powered Smart Delivery
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight">
              Never Miss a
              <span className="text-gradient"> Delivery </span>
              Again
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              India Post's intelligent delivery time slot system uses AI to predict the best delivery windows, reducing failed deliveries and improving customer satisfaction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="hero" size="lg" onClick={() => navigate('/register')} className="text-base px-8">
                Start Shipping <ArrowRight className="h-5 w-5 ml-1" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/login')} className="text-base px-8">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl md:text-4xl font-extrabold text-gradient">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Intelligent Delivery Features</h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Everything you need for seamless, predictable deliveries across India.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <Card key={f.title} className="shadow-card hover:shadow-glow transition-all duration-300 border-border/50 group">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg text-foreground">{f.title}</h3>
                <p className="text-muted-foreground text-sm mt-2">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: '1', title: 'Book & Choose Slot', desc: 'Sender books a consignment and selects a preferred delivery time slot.' },
              { step: '2', title: 'AI Optimizes', desc: 'Our AI suggests the best slot and predicts delivery success probability.' },
              { step: '3', title: 'Deliver & Track', desc: 'Postman delivers within the slot. Receiver can modify if needed.' },
            ].map((s) => (
              <div key={s.step} className="text-center space-y-3">
                <div className="mx-auto h-14 w-14 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
                  {s.step}
                </div>
                <h3 className="font-semibold text-lg text-foreground">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Login Cards */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-foreground mb-4">Quick Demo Access</h2>
        <p className="text-center text-muted-foreground mb-10">Try the system with pre-configured demo accounts</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { role: 'Sender', email: 'rajesh@example.com', desc: 'Book consignments' },
            { role: 'Receiver', email: 'priya@example.com', desc: 'Manage deliveries' },
            { role: 'Admin', email: 'admin@indiapost.gov.in', desc: 'Overview & analytics' },
            { role: 'Postman', email: 'suresh@indiapost.gov.in', desc: 'Delivery schedule' },
          ].map((d) => (
            <Card key={d.role} className="shadow-card hover:shadow-glow transition-all cursor-pointer group" onClick={() => navigate('/login', { state: { email: d.email } })}>
              <CardContent className="p-5 text-center">
                <CheckCircle2 className="h-8 w-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground">{d.role}</h3>
                <p className="text-xs text-muted-foreground mt-1">{d.desc}</p>
                <p className="text-xs text-primary mt-2 font-mono">{d.email}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 India Post — AI-Based Smart Delivery Time Slot System</p>
          <p className="mt-1">Reducing failed deliveries through intelligent scheduling</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
