-- Enable realtime for cart and cart_items tables
ALTER TABLE public.cart REPLICA IDENTITY FULL;
ALTER TABLE public.cart_items REPLICA IDENTITY FULL;

-- Add tables to realtime publication
ALTER PUBLICATION supabase_realtime ADD TABLE public.cart;
ALTER PUBLICATION supabase_realtime ADD TABLE public.cart_items;