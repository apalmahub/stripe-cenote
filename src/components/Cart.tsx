
import React from 'react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { useCart } from '@/hooks/useCart';
import { useCartCheckout } from '@/components/cart/useCartCheckout';
import CartTrigger from '@/components/cart/CartTrigger';
import CartHeader from '@/components/cart/CartHeader';
import EmptyCart from '@/components/cart/EmptyCart';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';

const Cart = () => {
  const { 
    cartItems, 
    cartId,
    isLoading, 
    isCartOpen,
    setIsCartOpen,
    updateCartItemQuantity, 
    removeFromCart, 
    clearCart, 
    getCartTotal, 
    getCartItemCount,
    loadCartItems
  } = useCart();

  const { isProcessing, handleCheckout } = useCartCheckout();

  const itemCount = getCartItemCount();
  const total = getCartTotal();

  const onCheckout = () => handleCheckout(cartItems, total, cartId, () => setIsCartOpen(false));

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <CartTrigger itemCount={itemCount} onRefreshCart={loadCartItems} />
      <SheetContent className="w-full max-w-md">
        <CartHeader />
        
        <div className="flex flex-col h-full py-6">
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-gray-500">Cargando carrito...</div>
            </div>
          ) : cartItems.length === 0 ? (
            <EmptyCart />
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4">
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateCartItemQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>

              <CartSummary
                total={total}
                isProcessing={isProcessing}
                onClearCart={clearCart}
                onCheckout={onCheckout}
              />
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Cart;
