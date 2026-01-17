import { useNavigate } from 'react-router-dom';
import { Check, Package, ArrowRight } from 'lucide-react';

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="mobile-container flex flex-col items-center justify-center min-h-screen px-8 py-12">
      {/* Success Animation */}
      <div className="relative mb-8 animate-scale-in">
        <div className="w-28 h-28 bg-blush rounded-full flex items-center justify-center">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center animate-pulse-soft">
            <Check className="w-10 h-10 text-primary-foreground" strokeWidth={3} />
          </div>
        </div>
        <div className="absolute -top-2 -right-2 text-3xl">✨</div>
        <div className="absolute -bottom-1 -left-3 text-2xl">🌹</div>
      </div>

      <h1 className="font-display text-2xl font-bold text-foreground mb-2 text-center animate-fade-in">
        Order Confirmed!
      </h1>
      <p className="text-muted-foreground text-center mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        Your beautiful gift is on its way. We'll notify you when it's delivered.
      </p>

      {/* Order Details Card */}
      <div className="w-full bg-card rounded-2xl border border-border shadow-card p-5 mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-blush rounded-full flex items-center justify-center">
            <Package className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Order #BL2024-3847</p>
            <p className="text-sm text-muted-foreground">Estimated delivery: Today, 6-8 PM</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-primary rounded-full" />
          <div className="flex-1 h-1.5 bg-primary/40 rounded-full" />
          <div className="flex-1 h-1.5 bg-secondary rounded-full" />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-primary font-medium">Confirmed</span>
          <span className="text-xs text-muted-foreground">On the way</span>
          <span className="text-xs text-muted-foreground">Delivered</span>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full space-y-3 animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <button
          onClick={() => navigate('/')}
          className="w-full py-4 bg-primary text-primary-foreground font-semibold rounded-2xl shadow-card hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          Continue Shopping
          <ArrowRight className="w-5 h-5" />
        </button>
        <button
          onClick={() => navigate('/profile')}
          className="w-full py-4 bg-secondary text-secondary-foreground font-semibold rounded-2xl hover:bg-secondary/80 transition-colors"
        >
          Track Order
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
