-- Optimize RLS policies by using subqueries for auth.uid()
-- This improves performance by evaluating auth.uid() once per query instead of once per row

-- Update cart table policies
DROP POLICY IF EXISTS "Users can view their own cart" ON public.cart;
CREATE POLICY "Users can view their own cart" 
  ON public.cart 
  FOR SELECT 
  USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update their own cart" ON public.cart;
CREATE POLICY "Users can update their own cart" 
  ON public.cart 
  FOR UPDATE 
  USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete their own cart" ON public.cart;
CREATE POLICY "Users can delete their own cart" 
  ON public.cart 
  FOR DELETE 
  USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can create their own cart" ON public.cart;
CREATE POLICY "Users can create their own cart" 
  ON public.cart 
  FOR INSERT 
  WITH CHECK ((SELECT auth.uid()) = user_id);

-- Update profiles table policies
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile" 
  ON public.profiles 
  FOR SELECT 
  USING ((SELECT auth.uid()) = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile" 
  ON public.profiles 
  FOR UPDATE 
  USING ((SELECT auth.uid()) = id);

-- Update cart_items table policies to use optimized subqueries
DROP POLICY IF EXISTS "Users can view their own cart items" ON public.cart_items;
CREATE POLICY "Users can view their own cart items" 
  ON public.cart_items 
  FOR SELECT 
  USING (EXISTS ( 
    SELECT 1 FROM cart 
    WHERE cart.id = cart_items.cart_id 
    AND cart.user_id = (SELECT auth.uid())
  ));

DROP POLICY IF EXISTS "Users can create their own cart items" ON public.cart_items;
CREATE POLICY "Users can create their own cart items" 
  ON public.cart_items 
  FOR INSERT 
  WITH CHECK (EXISTS ( 
    SELECT 1 FROM cart 
    WHERE cart.id = cart_items.cart_id 
    AND cart.user_id = (SELECT auth.uid())
  ));

DROP POLICY IF EXISTS "Users can update their own cart items" ON public.cart_items;
CREATE POLICY "Users can update their own cart items" 
  ON public.cart_items 
  FOR UPDATE 
  USING (EXISTS ( 
    SELECT 1 FROM cart 
    WHERE cart.id = cart_items.cart_id 
    AND cart.user_id = (SELECT auth.uid())
  ));

DROP POLICY IF EXISTS "Users can delete their own cart items" ON public.cart_items;
CREATE POLICY "Users can delete their own cart items" 
  ON public.cart_items 
  FOR DELETE 
  USING (EXISTS ( 
    SELECT 1 FROM cart 
    WHERE cart.id = cart_items.cart_id 
    AND cart.user_id = (SELECT auth.uid())
  ));