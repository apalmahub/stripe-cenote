import { supabase } from '@/integrations/supabase/client';
import { CartItem } from '@/types/cart';

export const cartService = {
  async getOrCreateCart(userId: string): Promise<string | null> {
    try {
      console.log('Getting or creating cart for user:', userId);
      
      // Buscar carrito activo existente - usando maybeSingle() para evitar errores con múltiples resultados
      const { data: existingCart, error: fetchError } = await supabase
        .from('cart')
        .select('id')
        .eq('user_id', userId)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (fetchError) {
        console.error('Error fetching cart:', fetchError);
        return null;
      }

      if (existingCart) {
        console.log('Found existing active cart:', existingCart.id);
        return existingCart.id;
      }

      // Crear nuevo carrito solo si no existe uno
      console.log('Creating new cart for user:', userId);
      const { data: newCart, error: createError } = await supabase
        .from('cart')
        .insert({ 
          user_id: userId,
          status: 'active'
        })
        .select('id')
        .single();

      if (createError) {
        console.error('Error creating cart:', createError);
        // Si falla por violación de restricción única, intentar obtener el carrito existente
        if (createError.code === '23505') {
          console.log('Cart already exists, trying to fetch it...');
          const { data: retryCart } = await supabase
            .from('cart')
            .select('id')
            .eq('user_id', userId)
            .eq('status', 'active')
            .order('created_at', { ascending: false })
            .limit(1)
            .maybeSingle();
          
          return retryCart?.id || null;
        }
        return null;
      }

      console.log('Created new cart:', newCart.id);
      return newCart.id;
    } catch (error) {
      console.error('Error in getOrCreateCart:', error);
      return null;
    }
  },

  async loadCartItems(cartId: string): Promise<CartItem[]> {
    console.log('Loading cart items for cart:', cartId);
    
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        *,
        products (
          id,
          name,
          product_type,
          price_amount,
          currency,
          description
        )
      `)
      .eq('cart_id', cartId);

    if (error) {
      console.error('Error loading cart items:', error);
      return [];
    }

    console.log('Raw cart items data from DB:', data);

    // Transform the data to match CartItem interface
    const transformedItems: CartItem[] = (data || []).map(item => ({
      id: item.id,
      product_name: item.product_name,
      product_type: item.product_type as 'cenote' | 'tour' | 'snorkel',
      price_amount: item.price_amount,
      currency: item.currency,
      quantity: item.quantity,
      product_id: item.product_id
    }));

    console.log('Transformed cart items:', transformedItems);
    return transformedItems;
  },

  async addCartItem(
    cartId: string,
    productId: string | null,
    productName: string,
    productType: 'cenote' | 'tour' | 'snorkel',
    priceAmount: number,
    currency: string,
    quantity: number
  ): Promise<boolean> {
    console.log('Adding item to cart:', {
      cartId,
      productId,
      productName,
      productType,
      priceAmount,
      currency,
      quantity
    });
    
    const insertData: any = {
      cart_id: cartId,
      product_name: productName,
      product_type: productType,
      price_amount: priceAmount,
      currency,
      quantity
    };

    // Solo agregar product_id si no es null o vacío
    if (productId && productId.trim() !== '') {
      insertData.product_id = productId;
    }

    const { data, error } = await supabase
      .from('cart_items')
      .insert(insertData)
      .select();

    if (error) {
      console.error('Error adding to cart:', error);
      return false;
    }

    console.log('Item added successfully to DB:', data);
    return true;
  },

  async updateCartItemQuantity(itemId: string, newQuantity: number): Promise<boolean> {
    console.log('Updating cart item quantity:', itemId, 'to', newQuantity);
    
    const { data, error } = await supabase
      .from('cart_items')
      .update({ quantity: newQuantity })
      .eq('id', itemId)
      .select();

    if (error) {
      console.error('Error updating cart item:', error);
      return false;
    }

    console.log('Cart item quantity updated successfully:', data);
    return true;
  },

  async removeCartItem(itemId: string): Promise<boolean> {
    console.log('Removing cart item:', itemId);
    
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', itemId);

    if (error) {
      console.error('Error removing from cart:', error);
      return false;
    }

    console.log('Cart item removed successfully');
    return true;
  },

  async clearCart(cartId: string): Promise<boolean> {
    console.log('Clearing cart:', cartId);
    
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('cart_id', cartId);

    if (error) {
      console.error('Error clearing cart:', error);
      return false;
    }

    console.log('Cart cleared successfully');
    return true;
  },

  async updateCartStatus(cartId: string, status: 'active' | 'abandoned' | 'completed'): Promise<boolean> {
    console.log('Updating cart status:', cartId, 'to', status);
    
    const { error } = await supabase
      .from('cart')
      .update({ status })
      .eq('id', cartId);

    if (error) {
      console.error('Error updating cart status:', error);
      return false;
    }

    console.log('Cart status updated successfully');
    return true;
  }
};
