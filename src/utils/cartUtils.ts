
import { CartItem } from '@/types/cart';

export const cartUtils = {
  calculateTotal(cartItems: CartItem[]): number {
    return cartItems.reduce((total, item) => {
      return total + (item.price_amount * item.quantity);
    }, 0);
  },

  getItemCount(cartItems: CartItem[]): number {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  },

  findExistingItem(
    cartItems: CartItem[],
    productName: string,
    productType: 'cenote' | 'tour' | 'snorkel' | 'subscription',
    priceAmount: number,
    currency: string
  ): CartItem | undefined {
    return cartItems.find(
      item => item.product_name === productName && 
              item.product_type === productType &&
              item.price_amount === priceAmount &&
              item.currency === currency
    );
  }
};
