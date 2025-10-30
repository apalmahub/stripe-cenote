
import { useCartState } from './useCartState';
import { useCartActions } from './useCartActions';
import { UseCartReturn } from '@/types/useCart';

export const useCart = (): UseCartReturn => {
  const {
    cartItems,
    cartId,
    isLoading,
    isCartOpen,
    setCartId,
    setIsCartOpen,
    loadCartItems
  } = useCartState();

  const actions = useCartActions({
    cartItems,
    cartId,
    setCartId,
    setIsCartOpen,
    loadCartItems
  });

  return {
    cartItems,
    cartId,
    isLoading,
    isCartOpen,
    setIsCartOpen,
    loadCartItems,
    ...actions
  };
};

export type { CartItem } from '@/types/useCart';
