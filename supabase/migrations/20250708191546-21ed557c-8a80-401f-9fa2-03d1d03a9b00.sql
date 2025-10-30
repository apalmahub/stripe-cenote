
-- Crear tabla para el carrito de compras
CREATE TABLE public.cart (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Crear tabla para los items del carrito
CREATE TABLE public.cart_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  cart_id UUID REFERENCES public.cart(id) ON DELETE CASCADE NOT NULL,
  product_name TEXT NOT NULL,
  product_type TEXT NOT NULL, -- 'cenote', 'tour', 'snorkel', 'subscription'
  price_amount INTEGER NOT NULL, -- precio en centavos
  currency TEXT NOT NULL DEFAULT 'usd',
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Habilitar Row Level Security para cart
ALTER TABLE public.cart ENABLE ROW LEVEL SECURITY;

-- Políticas para cart
CREATE POLICY "Users can view their own cart" 
  ON public.cart 
  FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own cart" 
  ON public.cart 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own cart" 
  ON public.cart 
  FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own cart" 
  ON public.cart 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Habilitar Row Level Security para cart_items
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

-- Políticas para cart_items
CREATE POLICY "Users can view their own cart items" 
  ON public.cart_items 
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.cart 
      WHERE cart.id = cart_items.cart_id 
      AND cart.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create their own cart items" 
  ON public.cart_items 
  FOR INSERT 
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.cart 
      WHERE cart.id = cart_items.cart_id 
      AND cart.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own cart items" 
  ON public.cart_items 
  FOR UPDATE 
  USING (
    EXISTS (
      SELECT 1 FROM public.cart 
      WHERE cart.id = cart_items.cart_id 
      AND cart.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete their own cart items" 
  ON public.cart_items 
  FOR DELETE 
  USING (
    EXISTS (
      SELECT 1 FROM public.cart 
      WHERE cart.id = cart_items.cart_id 
      AND cart.user_id = auth.uid()
    )
  );

-- Función para actualizar el timestamp de updated_at en cart
CREATE OR REPLACE FUNCTION public.handle_cart_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Trigger para actualizar automáticamente updated_at en cart
CREATE TRIGGER handle_cart_updated_at
  BEFORE UPDATE ON public.cart
  FOR EACH ROW EXECUTE FUNCTION public.handle_cart_updated_at();
