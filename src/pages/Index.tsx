import { useNavigate } from 'react-router-dom';
import { MapPin, Bell } from 'lucide-react';
import { SearchBar } from '@/components/SearchBar';
import { CategoryCard } from '@/components/CategoryCard';
import { ProductCard } from '@/components/ProductCard';
import { PromoBanner } from '@/components/PromoBanner';
import { categories, products } from '@/data/products';

const Index = () => {
  const navigate = useNavigate();
  const featuredProducts = products.filter(p => p.badge).slice(0, 4);

  return (
    <div className="mobile-container pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm px-5 pt-4 pb-3">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-muted-foreground">Deliver to</p>
            <div className="flex items-center gap-1.5 text-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-medium text-sm">Home, Dubai Marina</span>
            </div>
          </div>
          <button className="relative w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-soft border border-border hover:border-primary/30 transition-colors">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-background" />
          </button>
        </div>

        <SearchBar />
      </header>

      {/* Main Content */}
      <main className="px-5 space-y-6 pt-2">
        {/* Promo Banner */}
        <PromoBanner
          title="20% Off First Order"
          subtitle="Use code BLOOM20 at checkout"
          onClick={() => navigate('/products/flowers')}
        />

        {/* Categories */}
        <section className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-foreground">
              Categories
            </h2>
            <button 
              onClick={() => navigate('/categories')}
              className="text-sm font-medium text-primary hover:underline"
            >
              See All
            </button>
          </div>
          
          <div className="grid grid-cols-4 gap-3">
            {categories.slice(0, 8).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-foreground">
              Featured
            </h2>
            <button 
              onClick={() => navigate('/products/all')}
              className="text-sm font-medium text-primary hover:underline"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Subscription Teaser */}
        <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div
            onClick={() => navigate('/subscription')}
            className="bg-blush rounded-2xl p-5 border border-primary/10 cursor-pointer hover:shadow-card transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">🌸</div>
              <div className="flex-1">
                <h3 className="font-display text-base font-bold text-foreground mb-0.5">
                  Flower Subscriptions
                </h3>
                <p className="text-xs text-muted-foreground">
                  Fresh blooms delivered weekly from $49/week
                </p>
              </div>
              <div className="text-primary text-2xl">→</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
