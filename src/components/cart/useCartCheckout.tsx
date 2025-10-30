import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { CartItem } from '@/types/cart';
import { getStripe, createCheckoutSession } from '@/services/stripeService';

export const useCartCheckout = () => {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async (cartItems: CartItem[], total: number, cartId: string | null, onClose: () => void) => {
    if (cartItems.length === 0) {
      toast({
        title: "Carrito vacío",
        description: "Agrega productos al carrito antes de proceder al pago",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    try {
      // Preparar los items para Stripe
      const items = cartItems.map(item => ({
        price_data: {
          currency: item.currency || 'mxn',
          product_data: {
            name: item.productName,
          },
          unit_amount: item.amount,
        },
        quantity: item.quantity,
      }));

      // Crear la sesión de pago
      const session = await createCheckoutSession(
        items,
        `${window.location.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        `${window.location.origin}`
      );

      // Redirigir al checkout de Stripe
      const stripe = await getStripe();
      if (!stripe) {
        throw new Error('Error al cargar Stripe');
      }

      const { error } = await stripe.redirectToCheckout({
        sessionId: session.sessionId,
      });

      if (error) {
        throw new Error(error.message);
      }
    } catch (error: any) {
      console.error('Error processing payment:', error);
      toast({
        title: "Error",
        description: error.message || "Error al procesar el pago. Intenta de nuevo.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  return {
    handleCheckout,
    isProcessing
  };
};