
import { CartItem } from './cart';

export interface UseCartState {
  cartItems: CartItem[];
  cartId: string | null;
  isLoading: boolean;
  isCartOpen: boolean;
}

export interface UseCartActions {
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    productName: string,
    productType: 'cenote' | 'tour' | 'snorkel' | 'subscription',
    priceAmount: number,
    currency?: string,
    quantity?: number
  ) => Promise<void>;
  updateCartItemQuantity: (itemId: string, newQuantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  completeCart: () => Promise<boolean>;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  loadCartItems: () => Promise<void>;
}

export interface UseCartReturn extends UseCartState, UseCartActions {}

export type { CartItem };
