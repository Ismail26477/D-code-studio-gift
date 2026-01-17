import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Heart, Minus, Plus, ShoppingBag, Truck, Shield, Clock } from 'lucide-react';
import { useState } from 'react';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="mobile-container flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="mobile-container pb-28">
      {/* Image Header */}
      <div className="relative">
        <div className="aspect-square bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Top Actions */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-card"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center shadow-card transition-all',
              isFavorite ? 'bg-primary' : 'bg-card/90 backdrop-blur-sm'
            )}
          >
            <Heart
              className={cn('w-5 h-5', isFavorite && 'fill-primary-foreground text-primary-foreground')}
            />
          </button>
        </div>

        {/* Badge */}
        {product.badge && (
          <span className="absolute bottom-4 left-4 px-4 py-1.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full shadow-card">
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <main className="px-5 py-6 space-y-6">
        {/* Title & Rating */}
        <div className="animate-fade-in">
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            {product.name}
          </h1>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-gold text-gold" />
              <span className="font-semibold text-foreground">{product.rating}</span>
            </div>
            <span className="text-muted-foreground">({product.reviews} reviews)</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="font-display text-3xl font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-lg text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
          {product.originalPrice && (
            <span className="px-2 py-0.5 bg-blush text-primary text-xs font-semibold rounded-full">
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>

        {/* Description */}
        <div className="animate-fade-in" style={{ animationDelay: '0.15s' }}>
          <h3 className="font-display text-base font-semibold text-foreground mb-2">
            Description
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex flex-col items-center gap-2 p-3 bg-card rounded-xl border border-border">
            <Truck className="w-5 h-5 text-primary" />
            <span className="text-xs text-muted-foreground text-center">Free Delivery</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-card rounded-xl border border-border">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-xs text-muted-foreground text-center">Quality Guarantee</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-card rounded-xl border border-border">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-xs text-muted-foreground text-center">Same Day</span>
          </div>
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-between animate-fade-in" style={{ animationDelay: '0.25s' }}>
          <span className="font-medium text-foreground">Quantity</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-semibold text-lg w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Total Price</p>
            <p className="font-display text-xl font-bold text-primary">
              ${(product.price * quantity).toFixed(2)}
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground font-semibold rounded-2xl shadow-card hover:opacity-90 transition-opacity active:scale-[0.98]"
          >
            <ShoppingBag className="w-5 h-5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
