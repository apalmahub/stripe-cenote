
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { cartService } from '@/services/cartService';
import { CartItem } from '@/types/useCart';
import { supabase } from '@/integrations/supabase/client';

export const useCartState = () => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartId, setCartId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const loadCartItems = async () => {
    if (!cartId) {
      console.log('No cart ID available for loading items');
      return;
    }

    console.log('Loading cart items for cart ID:', cartId);
    setIsLoading(true);
    try {
      const items = await cartService.loadCartItems(cartId);
      console.log('Cart items loaded:', items);
      setCartItems(items);
    } catch (error) {
      console.error('Error in loadCartItems:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Initialize cart when user changes
  useEffect(() => {
    console.log('User changed:', user?.id);
    if (user) {
      console.log('User logged in, getting or creating cart');
      cartService.getOrCreateCart(user.id).then(id => {
        if (id) {
          console.log('Cart ID obtained:', id);
          setCartId(id);
        } else {
          console.error('Failed to get cart ID');
        }
      });
    } else {
      console.log('User logged out, clearing cart');
      setCartId(null);
      setCartItems([]);
    }
  }, [user]);

  // Load cart items when cart ID changes
  useEffect(() => {
    console.log('Cart ID changed to:', cartId);
    if (cartId) {
      console.log('Loading cart items for new cart ID');
      loadCartItems();
    } else {
      console.log('No cart ID, clearing cart items');
      setCartItems([]);
    }
  }, [cartId]);

  // Subscribe to real-time changes in cart_items
  useEffect(() => {
    if (!cartId) return;

    console.log('Setting up realtime subscription for cart:', cartId);
    
    const channel = supabase
      .channel('cart-changes')
      .on(
        'postgres_changes',
        {
          event: '*', // Listen to all events (INSERT, UPDATE, DELETE)
          schema: 'public',
          table: 'cart_items',
          filter: `cart_id=eq.${cartId}`
        },
        (payload) => {
          console.log('Realtime cart change received:', payload);
          
          // Reload cart items when any change occurs
          loadCartItems();
        }
      )
      .subscribe();

    return () => {
      console.log('Cleaning up realtime subscription');
      supabase.removeChannel(channel);
    };
  }, [cartId]);

  return {
    cartItems,
    setCartItems,
    cartId,
    setCartId,
    isLoading,
    setIsLoading,
    isCartOpen,
    setIsCartOpen,
    loadCartItems
  };
};
