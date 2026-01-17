import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { SubscriptionCard } from '@/components/SubscriptionCard';
import { subscriptionPlans } from '@/data/products';

const Subscription = () => {
  const navigate = useNavigate();

  return (
    <div className="mobile-container pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm px-5 pt-4 pb-4 border-b border-border">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-soft border border-border hover:border-primary/30 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-xl font-bold text-foreground">
            Flower Subscriptions
          </h1>
        </div>
      </header>

      <main className="px-5 py-6 space-y-6">
        {/* Hero */}
        <section className="text-center animate-fade-in">
          <div className="text-5xl mb-4">🌸</div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            Fresh Blooms, Always
          </h2>
          <p className="text-muted-foreground text-sm">
            Subscribe and receive beautiful seasonal flowers delivered to your door.
          </p>
        </section>

        {/* Plans */}
        <section className="space-y-4">
          {subscriptionPlans.map((plan, index) => (
            <div
              key={plan.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <SubscriptionCard
                plan={plan}
                onSelect={() => navigate('/checkout')}
              />
            </div>
          ))}
        </section>

        {/* Benefits */}
        <section className="bg-blush rounded-2xl p-5 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h3 className="font-display text-base font-semibold text-foreground mb-4">
            Subscriber Benefits
          </h3>
          <ul className="space-y-3 text-sm text-foreground">
            <li className="flex items-center gap-3">
              <span className="text-primary">✓</span>
              Cancel or pause anytime
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">✓</span>
              Exclusive seasonal varieties
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">✓</span>
              10% off all additional purchases
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">✓</span>
              Priority delivery slots
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Subscription;
