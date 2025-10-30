-- Agregar productos faltantes a la tabla products
INSERT INTO public.products (name, product_type, price_amount, currency, description, is_active) VALUES
-- Cenotes
('Gran Cenote', 'cenote', 6500, 'usd', 'Cenote abierto famoso por sus tortugas y formaciones rocosas', true),
('Cenote Azul', 'cenote', 9500, 'usd', 'Aguas azul turquesa en un entorno selvático único', true),
('Snorkel', 'snorkel', 2000, 'mxn', 'Equipo de snorkel profesional para tu aventura acuática', true),

-- Tours
('Tour de 3 Cenotes', 'tour', 14900, 'usd', 'Tour completo visitando 3 cenotes diferentes con transporte, guía certificado, equipo de snorkel y almuerzo incluido', true),
('Experiencia VIP Cenotes', 'tour', 19900, 'usd', 'Experiencia exclusiva con grupo reducido, fotógrafo profesional, bebidas premium y ceremonia maya', true),

-- Suscripciones/Membresías
('Membresía Básica', 'subscription', 1500, 'usd', 'Acceso básico a cenotes seleccionados con descuentos especiales', true)

-- Verificar si falta algún producto comparando con los existentes
ON CONFLICT (name, product_type, price_amount, currency) DO NOTHING;