import { Check } from 'lucide-react';
import { SubscriptionPlan } from '@/types';
import { cn } from '@/lib/utils';

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  onSelect?: () => void;
  className?: string;
}

export const SubscriptionCard = ({ plan, onSelect, className }: SubscriptionCardProps) => {
  return (
    <div
      className={cn(
        'relative bg-card rounded-2xl border shadow-card overflow-hidden transition-all duration-300',
        plan.popular
          ? 'border-primary scale-[1.02]'
          : 'border-border hover:border-primary/30',
        className
      )}
    >
      {plan.popular && (
        <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-1.5 text-xs font-semibold">
          Most Popular
        </div>
      )}

      <div className={cn('p-6', plan.popular && 'pt-10')}>
        <h3 className="font-display text-xl font-bold text-foreground mb-1">
          {plan.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>

        <div className="flex items-baseline gap-1 mb-6">
          <span className="font-display text-3xl font-bold text-primary">
            ${plan.price}
          </span>
          <span className="text-muted-foreground text-sm">
            /{plan.frequency === 'weekly' ? 'week' : plan.frequency === 'biweekly' ? '2 weeks' : 'month'}
          </span>
        </div>

        <ul className="space-y-3 mb-6">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 text-sm text-foreground">
              <div className="w-5 h-5 rounded-full bg-blush flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-primary" />
              </div>
              {feature}
            </li>
          ))}
        </ul>

        <button
          onClick={onSelect}
          className={cn(
            'w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300',
            plan.popular
              ? 'bg-primary text-primary-foreground hover:opacity-90'
              : 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground'
          )}
        >
          Subscribe Now
        </button>
      </div>
    </div>
  );
};
