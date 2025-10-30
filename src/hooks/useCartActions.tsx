import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { cartService } from '@/services/cartService';
import { productService } from '@/services/productService';
import { cartUtils } from '@/utils/cartUtils';
import { CartItem } from '@/types/useCart';

interface UseCartActionsProps {
  cartItems: CartItem[];
  cartId: string | null;
  setCartId: (id: string | null) => void;
  setIsCartOpen: (open: boolean) => void;
  loadCartItems: () => Promise<void>;
}

export const useCartActions = ({
  cartItems,
  cartId,
  setCartId,
  setIsCartOpen,
  loadCartItems
}: UseCartActionsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();

  const addToCart = async (
    productName: string,
    productType: 'cenote' | 'tour' | 'snorkel',
    priceAmount: number,
    currency: string = 'mxn',
    quantity: number = 1
  ) => {
    if (!user) {
      toast({
        title: "Error",
        description: "Debes iniciar sesión para agregar productos al carrito",
        variant: "destructive",
      });
      return;
    }

    try {
      console.log('Adding to cart:', { productName, productType, priceAmount, currency, quantity });
      
      let currentCartId = cartId;
      if (!currentCartId) {
        console.log('No cart ID, creating new cart');
        currentCartId = await cartService.getOrCreateCart(user.id);
        if (!currentCartId) {
          console.error('Could not get or create cart');
          toast({
            title: "Error",
            description: "No se pudo crear el carrito",
            variant: "destructive",
          });
          return;
        }
        console.log('New cart created with ID:', currentCartId);
        setCartId(currentCartId);
      }

      // Buscar producto en la base de datos
      const products = await productService.getAllProducts();
      const product = products.find(p => 
        p.name === productName && 
        p.product_type === productType &&
        p.price_amount === priceAmount &&
        p.currency === currency
      );

      if (!product) {
        console.warn('Product not found in database, using legacy approach');
        // Fallback para productos que no están en la tabla products
        const existingItem = cartUtils.findExistingItem(
          cartItems,
          productName,
          productType,
          priceAmount,
          currency
        );

        if (existingItem) {
          console.log('Item exists, updating quantity from', existingItem.quantity, 'to', existingItem.quantity + quantity);
          await updateCartItemQuantity(existingItem.id, existingItem.quantity + quantity);
        } else {
          console.log('Adding new item to cart (legacy)');
          const success = await cartService.addCartItem(
            currentCartId,
            null, // No product_id for legacy products
            productName,
            productType,
            priceAmount,
            currency,
            quantity
          );

          if (!success) {
            toast({
              title: "Error",
              description: "No se pudo agregar el producto al carrito",
              variant: "destructive",
            });
            return;
          }
        }
      } else {
        console.log('Using normalized product:', product.id);
        // Buscar item existente con product_id
        const existingItem = cartItems.find(item => 
          item.product_id === product.id
        );

        if (existingItem) {
          console.log('Product exists in cart, updating quantity from', existingItem.quantity, 'to', existingItem.quantity + quantity);
          await updateCartItemQuantity(existingItem.id, existingItem.quantity + quantity);
        } else {
          console.log('Adding new product to cart');
          const success = await cartService.addCartItem(
            currentCartId,
            product.id,
            product.name,
            product.product_type,
            product.price_amount,
            product.currency,
            quantity
          );

          if (!success) {
            toast({
              title: "Error",
              description: "No se pudo agregar el producto al carrito",
              variant: "destructive",
            });
            return;
          }
        }
      }

      console.log('Item added successfully, reloading cart items');
      await loadCartItems();

      toast({
        title: "Producto agregado",
        description: `${productName} agregado al carrito`,
      });

      // Abrir automáticamente la ventana del carrito
      setIsCartOpen(true);
    } catch (error) {
      console.error('Error in addToCart:', error);
      toast({
        title: "Error",
        description: "No se pudo agregar el producto al carrito",
        variant: "destructive",
      });
    }
  };

  const updateCartItemQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      await removeFromCart(itemId);
      return;
    }

    try {
      console.log('Updating cart item quantity:', itemId, 'to', newQuantity);
      const success = await cartService.updateCartItemQuantity(itemId, newQuantity);
      if (success) {
        console.log('Quantity updated successfully, reloading cart items');
        await loadCartItems();
      }
    } catch (error) {
      console.error('Error in updateCartItemQuantity:', error);
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      console.log('Removing item from cart:', itemId);
      const success = await cartService.removeCartItem(itemId);
      if (success) {
        console.log('Item removed successfully, reloading cart items');
        await loadCartItems();
        toast({
          title: "Producto eliminado",
          description: "Producto eliminado del carrito",
        });
      }
    } catch (error) {
      console.error('Error in removeFromCart:', error);
    }
  };

  const clearCart = async () => {
    if (!cartId) return;

    try {
      console.log('Clearing cart:', cartId);
      const success = await cartService.clearCart(cartId);
      if (success) {
        await loadCartItems();
        toast({
          title: "Carrito limpiado",
          description: "Todos los productos han sido eliminados del carrito",
        });
      }
    } catch (error) {
      console.error('Error in clearCart:', error);
    }
  };

  const completeCart = async () => {
    if (!cartId) return false;

    try {
      console.log('Completing cart:', cartId);
      const success = await cartService.updateCartStatus(cartId, 'completed');
      if (success) {
        // Crear nuevo carrito activo
        if (user) {
          const newCartId = await cartService.getOrCreateCart(user.id);
          setCartId(newCartId);
        }
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error in completeCart:', error);
      return false;
    }
  };

  const getCartTotal = () => {
    return cartUtils.calculateTotal(cartItems);
  };

  const getCartItemCount = () => {
    return cartUtils.getItemCount(cartItems);
  };

  return {
    addToCart,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
    completeCart,
    getCartTotal,
    getCartItemCount
  };
};
