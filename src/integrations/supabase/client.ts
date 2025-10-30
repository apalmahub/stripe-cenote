import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Crear una sesión de pago en Stripe a través de la función de Supabase
 * @param items - Los productos a pagar
 * @param successUrl - URL de redirección después de un pago exitoso
 * @param cancelUrl - URL de redirección después de cancelar el pago
 * @returns La sesión de pago de Stripe
 */
export const createStripeCheckoutSession = async (
  items: Array<{ 
    price_data: { 
      currency: string; 
      product_data: { name: string }; 
      unit_amount: number;
    }; 
    quantity: number 
  }>,
  successUrl: string,
  cancelUrl: string
) => {
  try {
    const response = await fetch('/functions/v1/stripe-checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items,
        successUrl,
        cancelUrl,
      }),
    });

    if (!response.ok) {
      throw new Error('Error al crear la sesión de pago');
    }

    const session = await response.json();
    return session;
  } catch (error) {
    console.error('Error al crear la sesión de pago en Stripe:', error);
    throw error;
  }
};