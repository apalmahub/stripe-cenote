-- Primero crear la extensión wrappers
CREATE EXTENSION IF NOT EXISTS wrappers WITH SCHEMA extensions;

-- Crear el wrapper para Stripe
CREATE FOREIGN DATA WRAPPER IF NOT EXISTS stripe_wrapper
  HANDLER extensions.wrappers_handler
  VALIDATOR extensions.wrappers_validator;