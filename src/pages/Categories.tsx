import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { CategoryCard } from '@/components/CategoryCard';
import { categories } from '@/data/products';

const Categories = () => {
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
            All Categories
          </h1>
        </div>
      </header>

      {/* Categories Grid */}
      <main className="px-5 py-6">
        <div className="grid grid-cols-3 gap-4">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Categories;
