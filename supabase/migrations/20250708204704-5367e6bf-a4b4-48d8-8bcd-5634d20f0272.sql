-- Limpiar carritos duplicados y agregar restricción única
-- Paso 1: Mantener solo el carrito más reciente por usuario y marcar el resto como abandonados
WITH latest_carts AS (
  SELECT 
    user_id,
    MAX(created_at) as latest_created_at
  FROM cart 
  WHERE status = 'active'
  GROUP BY user_id
)
UPDATE cart 
SET status = 'abandoned'
WHERE status = 'active' 
AND (user_id, created_at) NOT IN (
  SELECT user_id, latest_created_at 
  FROM latest_carts
);

-- Paso 2: Agregar índice único para prevenir múltiples carritos activos por usuario
CREATE UNIQUE INDEX CONCURRENTLY idx_cart_user_active 
ON cart (user_id) 
WHERE status = 'active';

-- Paso 3: Agregar comentario explicativo
COMMENT ON INDEX idx_cart_user_active IS 'Ensures only one active cart per user at any time';