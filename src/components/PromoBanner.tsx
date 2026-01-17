import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PromoBannerProps {
  title: string;
  subtitle: string;
  buttonText?: string;
  onClick?: () => void;
  className?: string;
}

export const PromoBanner = ({
  title,
  subtitle,
  buttonText = 'Shop Now',
  onClick,
  className,
}: PromoBannerProps) => {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-gradient-maroon p-6 shadow-elevated',
        className
      )}
    >
      {/* Decorative circles */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose/20 rounded-full blur-2xl" />
      <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-gold/10 rounded-full blur-xl" />

      <div className="relative z-10">
        <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">
          {title}
        </h3>
        <p className="text-primary-foreground/80 text-sm mb-4">
          {subtitle}
        </p>
        <button
          onClick={onClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-card text-primary font-semibold text-sm rounded-full hover:bg-primary-foreground transition-colors duration-300 shadow-card"
        >
          {buttonText}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Decorative flower emoji */}
      <div className="absolute top-4 right-4 text-4xl opacity-30">🌹</div>
    </div>
  );
};
