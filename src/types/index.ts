export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  frequency: 'weekly' | 'biweekly' | 'monthly';
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface Referral {
  code: string;
  earnings: number;
  referrals: number;
  pendingRewards: number;
}
