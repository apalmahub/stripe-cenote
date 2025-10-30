-- Eliminar columnas relacionadas con Stripe de la tabla payments
ALTER TABLE public.payments 
DROP COLUMN IF EXISTS stripe_session_id,
DROP COLUMN IF EXISTS stripe_payment_intent_id;

-- Eliminar columnas relacionadas con Stripe de la tabla products  
ALTER TABLE public.products
DROP COLUMN IF EXISTS stripe_price_id,
DROP COLUMN IF EXISTS stripe_product_id;

-- Eliminar funciones relacionadas con Stripe
DROP FUNCTION IF EXISTS public.sync_stripe_customer(text);
DROP FUNCTION IF EXISTS public.get_user_active_subscriptions(text);