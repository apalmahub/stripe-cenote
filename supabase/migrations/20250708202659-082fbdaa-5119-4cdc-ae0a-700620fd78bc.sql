
-- Crear tabla de productos para normalizar los datos
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  product_type TEXT NOT NULL CHECK (product_type IN ('cenote', 'tour', 'snorkel', 'subscription')),
  price_amount INTEGER NOT NULL, -- precio en centavos
  currency TEXT NOT NULL DEFAULT 'usd',
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Agregar estado al carrito
ALTER TABLE public.cart 
ADD COLUMN status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'abandoned', 'completed'));

-- Agregar product_id a cart_items
ALTER TABLE public.cart_items 
ADD COLUMN product_id UUID REFERENCES public.products(id);

-- Hacer product_id requerido después de migrar datos existentes
-- (mantenemos product_name y product_type temporalmente para compatibilidad)

-- Crear índices para mejorar performance
CREATE INDEX idx_products_type ON public.products(product_type);
CREATE INDEX idx_products_active ON public.products(is_active);
CREATE INDEX idx_cart_status ON public.cart(status);
CREATE INDEX idx_cart_user_status ON public.cart(user_id, status);
CREATE INDEX idx_cart_items_product ON public.cart_items(product_id);

-- Habilitar RLS para productos (solo lectura pública por ahora)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Política para que todos puedan leer productos activos
CREATE POLICY "Anyone can view active products" 
  ON public.products 
  FOR SELECT 
  USING (is_active = true);

-- Trigger para actualizar updated_at en productos
CREATE TRIGGER handle_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Insertar algunos productos de ejemplo
INSERT INTO public.products (name, product_type, price_amount, currency, description) VALUES
('Cenote Dos Ojos', 'cenote', 2500, 'usd', 'Experiencia única en cenote cristalino'),
('Tour Chichen Itza', 'tour', 8500, 'usd', 'Tour completo a la maravilla del mundo'),
('Snorkel en Akumal', 'snorkel', 4500, 'usd', 'Nada con tortugas marinas'),
('Suscripción Premium', 'subscription', 9900, 'usd', 'Acceso ilimitado a todas las experiencias');
