import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, CreditCard, Tag, Check, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'card' | 'apple'>('apple');

  const deliveryFee = total > 100 ? 0 : 10;
  const discount = promoApplied ? total * 0.2 : 0;
  const finalTotal = total + deliveryFee - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'BLOOM20') {
      setPromoApplied(true);
    }
  };

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/order-success');
  };

  return (
    <div className="mobile-container pb-36">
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
            Checkout
          </h1>
        </div>
      </header>

      <main className="px-5 py-6 space-y-6">
        {/* Delivery Address */}
        <section className="animate-fade-in">
          <h2 className="font-display text-base font-semibold text-foreground mb-3">
            Delivery Address
          </h2>
          <div className="bg-card rounded-2xl p-4 border border-border shadow-soft">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blush rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Home</p>
                <p className="text-sm text-muted-foreground">
                  Dubai Marina, Tower 5, Apt 2304
                </p>
              </div>
              <button className="text-sm font-medium text-primary">
                Change
              </button>
            </div>
          </div>
        </section>

        {/* Order Summary */}
        <section className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h2 className="font-display text-base font-semibold text-foreground mb-3">
            Order Summary
          </h2>
          <div className="bg-card rounded-2xl border border-border shadow-soft divide-y divide-border">
            {items.map((item) => (
              <div key={item.product.id} className="flex items-center gap-3 p-4">
                <div className="w-14 h-14 bg-secondary rounded-xl overflow-hidden">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground text-sm line-clamp-1">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-foreground">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Promo Code */}
        <section className="animate-fade-in" style={{ animationDelay: '0.15s' }}>
          <h2 className="font-display text-base font-semibold text-foreground mb-3">
            Promo Code
          </h2>
          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-card rounded-2xl border border-border">
              <Tag className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Enter code"
                disabled={promoApplied}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-sm uppercase"
              />
              {promoApplied && (
                <button onClick={() => { setPromoApplied(false); setPromoCode(''); }}>
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>
            <button
              onClick={handleApplyPromo}
              disabled={promoApplied || !promoCode}
              className={cn(
                'px-5 py-3 rounded-2xl font-semibold text-sm transition-colors',
                promoApplied
                  ? 'bg-primary/10 text-primary'
                  : 'bg-primary text-primary-foreground hover:opacity-90'
              )}
            >
              {promoApplied ? <Check className="w-5 h-5" /> : 'Apply'}
            </button>
          </div>
          {promoApplied && (
            <p className="text-sm text-primary mt-2">
              ✨ 20% discount applied!
            </p>
          )}
        </section>

        {/* Payment Method */}
        <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h2 className="font-display text-base font-semibold text-foreground mb-3">
            Payment Method
          </h2>
          <div className="space-y-3">
            <button
              onClick={() => setSelectedPayment('apple')}
              className={cn(
                'w-full flex items-center gap-4 p-4 bg-card rounded-2xl border shadow-soft transition-all',
                selectedPayment === 'apple' ? 'border-primary' : 'border-border'
              )}
            >
              <div className="w-12 h-12 bg-foreground rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-card" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-foreground">Apple Pay</p>
                <p className="text-xs text-muted-foreground">Fast & Secure</p>
              </div>
              <div className={cn(
                'w-6 h-6 rounded-full border-2 flex items-center justify-center',
                selectedPayment === 'apple' ? 'border-primary bg-primary' : 'border-border'
              )}>
                {selectedPayment === 'apple' && <Check className="w-4 h-4 text-primary-foreground" />}
              </div>
            </button>

            <button
              onClick={() => setSelectedPayment('card')}
              className={cn(
                'w-full flex items-center gap-4 p-4 bg-card rounded-2xl border shadow-soft transition-all',
                selectedPayment === 'card' ? 'border-primary' : 'border-border'
              )}
            >
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-foreground" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-foreground">Credit Card</p>
                <p className="text-xs text-muted-foreground">Visa, Mastercard</p>
              </div>
              <div className={cn(
                'w-6 h-6 rounded-full border-2 flex items-center justify-center',
                selectedPayment === 'card' ? 'border-primary bg-primary' : 'border-border'
              )}>
                {selectedPayment === 'card' && <Check className="w-4 h-4 text-primary-foreground" />}
              </div>
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Order Summary */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="max-w-md mx-auto p-5 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">${total.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-primary">Discount (20%)</span>
                <span className="font-medium text-primary">-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className="font-medium">
                {deliveryFee === 0 ? (
                  <span className="text-primary">Free</span>
                ) : (
                  `$${deliveryFee.toFixed(2)}`
                )}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-border">
              <span className="font-semibold">Total</span>
              <span className="font-display text-xl font-bold text-primary">
                ${finalTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full py-4 bg-primary text-primary-foreground font-semibold rounded-2xl shadow-card hover:opacity-90 transition-opacity active:scale-[0.98] flex items-center justify-center gap-2"
          >
            {selectedPayment === 'apple' && (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
            )}
            Pay ${finalTotal.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
