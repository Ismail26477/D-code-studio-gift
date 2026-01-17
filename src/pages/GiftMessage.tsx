import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Check, Heart, Star, Gift, Sparkles, PartyPopper, Cake } from 'lucide-react';
import { cn } from '@/lib/utils';

const cardDesigns = [
  { id: 'romantic', name: 'Romantic', icon: Heart, gradient: 'from-primary to-rose-400', pattern: 'hearts' },
  { id: 'celebration', name: 'Celebration', icon: PartyPopper, gradient: 'from-amber-500 to-orange-400', pattern: 'confetti' },
  { id: 'elegant', name: 'Elegant', icon: Sparkles, gradient: 'from-slate-700 to-slate-500', pattern: 'minimal' },
  { id: 'birthday', name: 'Birthday', icon: Cake, gradient: 'from-pink-500 to-purple-400', pattern: 'balloons' },
  { id: 'premium', name: 'Premium', icon: Star, gradient: 'from-amber-600 to-yellow-500', pattern: 'gold' },
  { id: 'classic', name: 'Classic', icon: Gift, gradient: 'from-primary to-primary/80', pattern: 'floral' },
];

const fontStyles = [
  { id: 'elegant', name: 'Elegant', className: 'font-display italic' },
  { id: 'modern', name: 'Modern', className: 'font-sans' },
  { id: 'playful', name: 'Playful', className: 'font-display' },
];

const GiftMessage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedCard, setSelectedCard] = useState('romantic');
  const [selectedFont, setSelectedFont] = useState('elegant');
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const selectedCardDesign = cardDesigns.find(c => c.id === selectedCard);
  const selectedFontStyle = fontStyles.find(f => f.id === selectedFont);

  const handleSave = () => {
    // Save gift message to cart/checkout context
    const giftMessage = {
      cardDesign: selectedCard,
      fontStyle: selectedFont,
      recipientName,
      senderName,
      message,
    };
    console.log('Gift message saved:', giftMessage);
    navigate(-1);
  };

  return (
    <div className="mobile-container pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm px-5 pt-4 pb-4 border-b border-border">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-soft border border-border hover:border-primary/30 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">
              Gift Message
            </h1>
            <p className="text-xs text-muted-foreground">Add a personal touch</p>
          </div>
        </div>
      </header>

      <main className="px-5 py-6 space-y-8">
        {/* Card Design Selection */}
        <section className="animate-fade-in">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">
            Choose Card Design
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {cardDesigns.map((card) => {
              const IconComponent = card.icon;
              return (
                <button
                  key={card.id}
                  onClick={() => setSelectedCard(card.id)}
                  className={cn(
                    'relative aspect-[3/4] rounded-2xl overflow-hidden transition-all duration-300',
                    selectedCard === card.id 
                      ? 'ring-2 ring-primary ring-offset-2 ring-offset-background scale-[1.02]' 
                      : 'hover:scale-[1.02]'
                  )}
                >
                  <div className={cn(
                    'absolute inset-0 bg-gradient-to-br',
                    card.gradient
                  )} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <IconComponent className="w-8 h-8 mb-2" />
                    <span className="text-xs font-medium">{card.name}</span>
                  </div>
                  {selectedCard === card.id && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Font Style Selection */}
        <section className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h2 className="font-display text-base font-semibold text-foreground mb-4">
            Font Style
          </h2>
          <div className="flex gap-3">
            {fontStyles.map((font) => (
              <button
                key={font.id}
                onClick={() => setSelectedFont(font.id)}
                className={cn(
                  'flex-1 py-3 px-4 rounded-2xl border transition-all',
                  selectedFont === font.id
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card border-border hover:border-primary/30'
                )}
              >
                <span className={cn('text-sm', font.className)}>{font.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Message Form */}
        <section className="animate-fade-in space-y-4" style={{ animationDelay: '0.2s' }}>
          <h2 className="font-display text-base font-semibold text-foreground">
            Your Message
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">To</label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Recipient's name"
                className="w-full px-4 py-3 bg-card rounded-2xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground"
              />
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your heartfelt message here..."
                rows={4}
                maxLength={200}
                className="w-full px-4 py-3 bg-card rounded-2xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground resize-none"
              />
              <p className="text-xs text-muted-foreground text-right mt-1">
                {message.length}/200
              </p>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">From</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-3 bg-card rounded-2xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </section>

        {/* Card Preview */}
        <section className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-base font-semibold text-foreground">
              Preview
            </h2>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="text-sm text-primary font-medium"
            >
              {showPreview ? 'Hide' : 'Show'} Preview
            </button>
          </div>
          
          {showPreview && (
            <div className={cn(
              'relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card',
              'bg-gradient-to-br',
              selectedCardDesign?.gradient
            )}>
              {/* Decorative Pattern */}
              <div className="absolute inset-0 opacity-10">
                {selectedCardDesign?.pattern === 'hearts' && (
                  <div className="absolute inset-0 flex flex-wrap justify-center items-center gap-4 p-4">
                    {[...Array(12)].map((_, i) => (
                      <Heart key={i} className="w-6 h-6 fill-white" />
                    ))}
                  </div>
                )}
                {selectedCardDesign?.pattern === 'confetti' && (
                  <div className="absolute inset-0 flex flex-wrap justify-center items-center gap-2 p-4">
                    {[...Array(20)].map((_, i) => (
                      <div 
                        key={i} 
                        className="w-2 h-2 bg-white rounded-full"
                        style={{ 
                          transform: `rotate(${i * 18}deg) translateY(${i % 3 * 10}px)` 
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
              
              {/* Message Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white text-center">
                {recipientName && (
                  <p className={cn('text-sm opacity-90 mb-1', selectedFontStyle?.className)}>
                    Dear {recipientName},
                  </p>
                )}
                <p className={cn(
                  'text-base leading-relaxed',
                  selectedFontStyle?.className
                )}>
                  {message || 'Your message will appear here...'}
                </p>
                {senderName && (
                  <p className={cn('text-sm opacity-90 mt-4', selectedFontStyle?.className)}>
                    With love, {senderName}
                  </p>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-5">
        <div className="max-w-md mx-auto flex gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 py-4 bg-secondary text-foreground font-semibold rounded-2xl hover:opacity-90 transition-opacity"
          >
            Skip
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-4 bg-primary text-primary-foreground font-semibold rounded-2xl shadow-card hover:opacity-90 transition-opacity active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Gift className="w-5 h-5" />
            Add to Gift
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiftMessage;
