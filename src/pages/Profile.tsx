import { useNavigate } from 'react-router-dom';
import { ChevronRight, Package, Heart, MapPin, CreditCard, Bell, HelpCircle, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const Profile = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Package, label: 'My Orders', path: '/orders', badge: '2' },
    { icon: Heart, label: 'Wishlist', path: '/wishlist' },
    { icon: MapPin, label: 'Delivery Addresses', path: '/addresses' },
    { icon: CreditCard, label: 'Payment Methods', path: '/payments' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: HelpCircle, label: 'Help & Support', path: '/support' },
  ];

  return (
    <div className="mobile-container pb-24">
      {/* Header */}
      <header className="px-5 pt-6 pb-4">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Profile
        </h1>
      </header>

      <main className="px-5 space-y-6">
        {/* User Card */}
        <section className="bg-card rounded-2xl p-5 border border-border shadow-card animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blush rounded-full flex items-center justify-center">
              <span className="font-display text-2xl font-bold text-primary">SM</span>
            </div>
            <div className="flex-1">
              <h2 className="font-display text-lg font-bold text-foreground">
                Sarah Mitchell
              </h2>
              <p className="text-sm text-muted-foreground">
                sarah.mitchell@email.com
              </p>
            </div>
            <button className="text-sm font-medium text-primary">
              Edit
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-border">
            <div className="text-center">
              <p className="font-display text-xl font-bold text-foreground">12</p>
              <p className="text-xs text-muted-foreground">Orders</p>
            </div>
            <div className="text-center">
              <p className="font-display text-xl font-bold text-foreground">$45</p>
              <p className="text-xs text-muted-foreground">Rewards</p>
            </div>
            <div className="text-center">
              <p className="font-display text-xl font-bold text-foreground">3</p>
              <p className="text-xs text-muted-foreground">Referrals</p>
            </div>
          </div>
        </section>

        {/* Menu Items */}
        <section className="bg-card rounded-2xl border border-border shadow-soft overflow-hidden animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {menuItems.map((item, index) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                'w-full flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors',
                index !== menuItems.length - 1 && 'border-b border-border'
              )}
            >
              <div className="w-10 h-10 bg-blush rounded-full flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="flex-1 text-left font-medium text-foreground">
                {item.label}
              </span>
              {item.badge && (
                <span className="px-2.5 py-0.5 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </section>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-3 py-4 text-destructive font-medium animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </main>
    </div>
  );
};

export default Profile;
