-- Agregar columnas de Stripe a la tabla products
ALTER TABLE public.products 
ADD COLUMN stripe_product_id TEXT UNIQUE,
ADD COLUMN stripe_price_id TEXT UNIQUE;

-- Agregar índices para mejorar el rendimiento de las búsquedas
CREATE INDEX idx_products_stripe_product_id ON public.products(stripe_product_id);
CREATE INDEX idx_products_stripe_price_id ON public.products(stripe_price_id);

-- Agregar comentarios para documentar las columnas
COMMENT ON COLUMN public.products.stripe_product_id IS 'ID del producto en Stripe';
COMMENT ON COLUMN public.products.stripe_price_id IS 'ID del precio en Stripe';