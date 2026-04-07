import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Package, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'sender': return '/sender';
      case 'receiver': return '/receiver';
      case 'admin':
      case 'postman': return '/admin';
      default: return '/';
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="gradient-primary rounded-lg p-2">
            <Package className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <span className="font-bold text-lg text-foreground">India Post</span>
            <span className="hidden sm:inline text-xs text-muted-foreground ml-2">Smart Delivery</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-muted-foreground">
                Welcome, <span className="font-medium text-foreground">{user?.name}</span>
                <span className="ml-1 text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full capitalize">{user?.role}</span>
              </span>
              <Button variant="ghost" size="sm" onClick={() => navigate(getDashboardLink())}>Dashboard</Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-1" /> Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Login</Button>
              <Button variant="hero" size="sm" onClick={() => navigate('/register')}>Get Started</Button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-card p-4 space-y-2 animate-fade-in">
          {isAuthenticated ? (
            <>
              <p className="text-sm text-muted-foreground mb-2">
                {user?.name} <span className="capitalize">({user?.role})</span>
              </p>
              <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => { navigate(getDashboardLink()); setMobileOpen(false); }}>Dashboard</Button>
              <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => { handleLogout(); setMobileOpen(false); }}>Logout</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => { navigate('/login'); setMobileOpen(false); }}>Login</Button>
              <Button variant="hero" size="sm" className="w-full" onClick={() => { navigate('/register'); setMobileOpen(false); }}>Get Started</Button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
