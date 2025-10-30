// @ts-ignore
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.50.3';
import Stripe from 'https://esm.sh/stripe@16.12.0?target=deno&no-check';

const stripe = Stripe(Deno.env.get('STRIPE_SECRET_KEY')!);
const endpointSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET')!;

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Manejar solicitudes OPTIONS para CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const signature = req.headers.get('Stripe-Signature');
    const body = await req.text();
    
    let event;
    
    try {
      event = stripe.webhooks.constructEvent(body, signature!, endpointSecret);
    } catch (err) {
      console.error('Error verificando webhook:', err.message);
      return new Response(`Webhook Error: ${err.message}`, { status: 400 });
    }

    // Manejar el evento
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        console.log('Pago completado:', session.id);
        
        // Aquí puedes actualizar tu base de datos con la información del pago
        // Por ejemplo, marcar una orden como pagada
        break;
        
      case 'checkout.session.async_payment_succeeded':
        const asyncSession = event.data.object;
        console.log('Pago asíncrono completado:', asyncSession.id);
        break;
        
      case 'checkout.session.async_payment_failed':
        const failedSession = event.data.object;
        console.log('Pago asíncrono fallido:', failedSession.id);
        break;
        
      default:
        console.log(`Evento no manejado: ${event.type}`);
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { "Content-Type": "application/json", ...corsHeaders }
    });
  } catch (error) {
    console.error('Error procesando webhook:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500, 
        headers: { 
          "Content-Type": "application/json",
          ...corsHeaders
        } 
      },
    );
  }
});