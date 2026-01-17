import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, SlidersHorizontal } from 'lucide-react';
import { SearchBar } from '@/components/SearchBar';
import { ProductCard } from '@/components/ProductCard';
import { products, categories } from '@/data/products';

const ProductList = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const category = categories.find((c) => c.id === categoryId);
  const filteredProducts =
    categoryId === 'all'
      ? products
      : products.filter((p) => p.category === categoryId);

  return (
    <div className="mobile-container pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm px-5 pt-4 pb-4 space-y-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-soft border border-border hover:border-primary/30 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-display text-xl font-bold text-foreground">
              {categoryId === 'all' ? 'All Products' : category?.name || 'Products'}
            </h1>
            <p className="text-xs text-muted-foreground">
              {filteredProducts.length} items
            </p>
          </div>
          <button className="w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-soft border border-border hover:border-primary/30 transition-colors">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        <SearchBar placeholder={`Search in ${category?.name || 'products'}...`} />
      </header>

      {/* Products Grid */}
      <main className="px-5 py-4">
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">🌸</p>
            <p className="text-muted-foreground">No products found</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductList;
