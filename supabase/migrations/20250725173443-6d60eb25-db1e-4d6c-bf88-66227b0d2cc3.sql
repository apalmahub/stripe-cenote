-- Migración para cambiar amount a decimal y currency a MXN

-- 1. Cambiar la columna amount de integer a numeric(10,2) y convertir centavos a pesos
ALTER TABLE public.payments 
ALTER COLUMN amount TYPE NUMERIC(10,2) 
USING (amount / 100.0);

-- 2. Cambiar el default de currency de 'usd' a 'mxn'
ALTER TABLE public.payments 
ALTER COLUMN currency SET DEFAULT 'mxn';

-- 3. Actualizar los registros existentes que tengan 'usd' a 'mxn'
UPDATE public.payments 
SET currency = 'mxn' 
WHERE currency = 'usd';