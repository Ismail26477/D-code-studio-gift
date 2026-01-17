import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Copy, Share2, Gift, DollarSign, Users, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const Refer = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const referralCode = 'BLOOM2024';
  const earnings = 45.00;
  const pendingRewards = 15.00;
  const totalReferrals = 3;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async (platform: 'whatsapp' | 'copy') => {
    const message = `🌹 Get $15 off your first order at Bloom! Use my code: ${referralCode}. Shop beautiful flowers, gifts & more!`;
    
    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    } else {
      navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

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
            Refer & Earn
          </h1>
        </div>
      </header>

      <main className="px-5 py-6 space-y-6">
        {/* Hero Section */}
        <section className="text-center animate-fade-in">
          <div className="w-20 h-20 bg-blush rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            Give $15, Get $15
          </h2>
          <p className="text-muted-foreground text-sm">
            Share the love! Invite friends and both of you get $15 off.
          </p>
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-3 gap-3 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="bg-card rounded-2xl p-4 border border-border shadow-soft text-center">
            <DollarSign className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-display text-xl font-bold text-foreground">${earnings}</p>
            <p className="text-xs text-muted-foreground">Earned</p>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border shadow-soft text-center">
            <Users className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-display text-xl font-bold text-foreground">{totalReferrals}</p>
            <p className="text-xs text-muted-foreground">Referrals</p>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border shadow-soft text-center">
            <Gift className="w-6 h-6 text-gold mx-auto mb-2" />
            <p className="font-display text-xl font-bold text-foreground">${pendingRewards}</p>
            <p className="text-xs text-muted-foreground">Pending</p>
          </div>
        </section>

        {/* Referral Code */}
        <section className="animate-fade-in" style={{ animationDelay: '0.15s' }}>
          <h3 className="font-display text-base font-semibold text-foreground mb-3">
            Your Referral Code
          </h3>
          <div className="bg-card rounded-2xl p-5 border border-primary/20 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="font-display text-2xl font-bold text-primary tracking-wider">
                  {referralCode}
                </div>
              </div>
              <button
                onClick={handleCopyCode}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                  copied
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground'
                )}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleShare('whatsapp')}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white rounded-xl font-medium text-sm hover:opacity-90 transition-opacity"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </button>
              <button
                onClick={() => handleShare('copy')}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-secondary text-secondary-foreground rounded-xl font-medium text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Share2 className="w-5 h-5" />
                Share Link
              </button>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h3 className="font-display text-base font-semibold text-foreground mb-4">
            How It Works
          </h3>
          <div className="space-y-4">
            {[
              { step: 1, title: 'Share Your Code', desc: 'Send your code to friends via WhatsApp or any platform' },
              { step: 2, title: 'Friend Gets $15 Off', desc: 'They get $15 off their first order over $50' },
              { step: 3, title: 'You Earn $15', desc: 'Once they complete their purchase, you get $15 credit' },
            ].map((item, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Refer;
