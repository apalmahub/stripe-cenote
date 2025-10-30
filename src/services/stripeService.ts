import { loadStripe, Stripe } from '@stripe/stripe-js';
import { createStripeCheckoutSession } from '@/integrations/supabase/client';

// Asegúrate de agregar tu clave pública de Stripe en el archivo .env.local
const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

if (!STRIPE_PUBLISHABLE_KEY) {
  throw new Error('Missing Stripe publishable key in environment variables');
}

let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
  }
  return stripePromise;
};

/**
 * Crear una sesión de pago en Stripe
 * @param items - Los productos a pagar
 * @param currency - La moneda (por ejemplo, 'mxn' para pesos mexicanos)
 * @param successUrl - URL de redirección después de un pago exitoso
 * @param cancelUrl - URL de redirección después de cancelar el pago
 * @returns La sesión de pago de Stripe
 */
export const createCheckoutSession = async (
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
    const session = await createStripeCheckoutSession(items, successUrl, cancelUrl);
    return session;
  } catch (error) {
    console.error('Error al crear la sesión de pago:', error);
    throw error;
  }
};