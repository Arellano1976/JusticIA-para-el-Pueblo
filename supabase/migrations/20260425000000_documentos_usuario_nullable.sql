-- ─────────────────────────────────────────────────────────────────────────────
-- Permitir documentos anónimos (usuario_id nullable)
-- Los usuarios pueden generar y ver el documento sin registrarse.
-- El registro es obligatorio solo antes del pago.
-- ─────────────────────────────────────────────────────────────────────────────

-- Hacer nullable usuario_id en documentos
ALTER TABLE documentos ALTER COLUMN usuario_id DROP NOT NULL;

-- Actualizar la política de SELECT para permitir acceso a documentos anónimos
-- por service_role (la API admin los puede leer por ID)
-- El RLS existente ya lo contempla: service_role siempre puede leer.
-- Solo necesitamos asegurarnos que la política no rompa con usuario_id NULL.

DROP POLICY IF EXISTS "documentos_select_propio" ON documentos;
CREATE POLICY "documentos_select_propio" ON documentos
  FOR SELECT USING (
    (usuario_id IS NOT NULL AND usuario_id = auth.uid())
    OR auth.role() = 'service_role'
  );

-- Permitir insertar documentos anónimos (usuario_id NULL) desde la API
DROP POLICY IF EXISTS "documentos_insert_service" ON documentos;
CREATE POLICY "documentos_insert_service" ON documentos
  FOR INSERT WITH CHECK (auth.role() = 'service_role');

-- Permitir actualizar documentos (ej. asociar usuario después del registro)
DROP POLICY IF EXISTS "documentos_update_service" ON documentos;
CREATE POLICY "documentos_update_service" ON documentos
  FOR UPDATE USING (auth.role() = 'service_role');
