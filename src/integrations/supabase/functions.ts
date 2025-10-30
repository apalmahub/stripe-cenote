import { Stripe } from 'stripe';

// Inicializar Stripe con la clave secreta
const stripe = new Stripe(import.meta.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20', // Usa la última versión de la API
});

/**
 * Crear una sesión de pago en Stripe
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
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items,
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      billing_address_collection: 'auto',
    });

    return {
      sessionId: session.id,
      url: session.url
    };
  } catch (error) {
    console.error('Error al crear la sesión de pago en Stripe:', error);
    throw new Error('Error al crear la sesión de pago');
  }
};