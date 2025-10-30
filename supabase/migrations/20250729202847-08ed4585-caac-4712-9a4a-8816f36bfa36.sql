-- Crear el foreign data wrapper específico para Stripe
CREATE FOREIGN DATA WRAPPER stripe_wrapper
  HANDLER extensions.stripe_fdw_handler
  VALIDATOR extensions.stripe_fdw_validator;

-- Crear el servidor para Stripe con tu API key
CREATE SERVER stripe_server
  FOREIGN DATA WRAPPER stripe_wrapper
  OPTIONS (
    api_key 'sk_test_51NIF1vAhGEkm4i58KCUNmBGZEnhU0BlW50XcEaSfG1GOSCCy7iJGwlJkMeYX5bO3GFMoD7hJNU3TB7dHjfBwH24m00lqIQp03b'
  );

-- Crear esquema para las tablas de Stripe
CREATE SCHEMA IF NOT EXISTS stripe;

-- Crear tabla virtual para customers de Stripe
CREATE FOREIGN TABLE stripe.customers (
  id text,
  email text,
  name text,
  description text,
  created timestamp,
  updated timestamp
)
SERVER stripe_server
OPTIONS (
  object 'customers'
);

-- Crear tabla virtual para subscriptions de Stripe
CREATE FOREIGN TABLE stripe.subscriptions (
  id text,
  customer_id text,
  status text,
  current_period_start timestamp,
  current_period_end timestamp,
  created timestamp,
  updated timestamp
)
SERVER stripe_server
OPTIONS (
  object 'subscriptions'
);

-- Crear tabla virtual para payment intents de Stripe
CREATE FOREIGN TABLE stripe.payment_intents (
  id text,
  customer_id text,
  amount bigint,
  currency text,
  status text,
  created timestamp,
  updated timestamp
)
SERVER stripe_server
OPTIONS (
  object 'payment_intents'
);

-- Crear funciones helper para sincronización
CREATE OR REPLACE FUNCTION sync_stripe_customer(user_email text)
RETURNS TABLE(stripe_customer_id text, customer_email text, customer_name text)
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT 
    sc.id as stripe_customer_id,
    sc.email as customer_email,
    sc.name as customer_name
  FROM stripe.customers sc 
  WHERE sc.email = user_email
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION get_user_active_subscriptions(user_email text)
RETURNS TABLE(
  subscription_id text, 
  status text, 
  current_period_start timestamp,
  current_period_end timestamp
)
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT 
    ss.id as subscription_id,
    ss.status,
    ss.current_period_start,
    ss.current_period_end
  FROM stripe.subscriptions ss
  JOIN stripe.customers sc ON ss.customer_id = sc.id
  WHERE sc.email = user_email 
    AND ss.status = 'active';
$$;