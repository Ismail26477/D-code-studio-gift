import { useNavigate } from 'react-router-dom';
import { Category } from '@/types';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: Category;
  className?: string;
}

export const CategoryCard = ({ category, className }: CategoryCardProps) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/products/${category.id}`)}
      className={cn(
        'flex flex-col items-center gap-2 p-4 bg-card rounded-2xl border border-border shadow-soft',
        'hover:shadow-card hover:border-primary/20 hover:scale-105',
        'transition-all duration-300 active:scale-95',
        className
      )}
    >
      <div className="w-14 h-14 flex items-center justify-center bg-blush rounded-xl text-3xl">
        {category.icon}
      </div>
      <span className="text-xs font-medium text-foreground text-center leading-tight">
        {category.name}
      </span>
    </button>
  );
};
