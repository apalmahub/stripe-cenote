-- Verificar y crear extensión wrappers
CREATE EXTENSION IF NOT EXISTS wrappers WITH SCHEMA extensions;

-- Crear el wrapper para Stripe (sin IF NOT EXISTS)
CREATE FOREIGN DATA WRAPPER stripe_wrapper
  HANDLER extensions.wrappers_handler
  VALIDATOR extensions.wrappers_validator;