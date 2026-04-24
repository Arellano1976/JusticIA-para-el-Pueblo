-- Row Level Security — JusticIA para el Pueblo
ALTER TABLE usuarios     ENABLE ROW LEVEL SECURITY;
ALTER TABLE documentos   ENABLE ROW LEVEL SECURITY;
ALTER TABLE pagos        ENABLE ROW LEVEL SECURITY;
ALTER TABLE suscripciones_abogados ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "usuarios_select_propio"  ON usuarios;
DROP POLICY IF EXISTS "usuarios_update_propio"  ON usuarios;
DROP POLICY IF EXISTS "usuarios_insert_service" ON usuarios;
DROP POLICY IF EXISTS "usuarios_delete_service" ON usuarios;
CREATE POLICY "usuarios_select_propio"  ON usuarios FOR SELECT USING (id = auth.uid() OR auth.role() = 'service_role');
CREATE POLICY "usuarios_update_propio"  ON usuarios FOR UPDATE USING (id = auth.uid() OR auth.role() = 'service_role');
CREATE POLICY "usuarios_insert_service" ON usuarios FOR INSERT WITH CHECK (auth.role() = 'service_role');
CREATE POLICY "usuarios_delete_service" ON usuarios FOR DELETE USING (auth.role() = 'service_role');

DROP POLICY IF EXISTS "documentos_select_propio"  ON documentos;
DROP POLICY IF EXISTS "documentos_insert_service" ON documentos;
DROP POLICY IF EXISTS "documentos_update_service" ON documentos;
DROP POLICY IF EXISTS "documentos_delete_service" ON documentos;
CREATE POLICY "documentos_select_propio"  ON documentos FOR SELECT USING (usuario_id = auth.uid() OR auth.role() = 'service_role');
CREATE POLICY "documentos_insert_service" ON documentos FOR INSERT WITH CHECK (auth.role() = 'service_role');
CREATE POLICY "documentos_update_service" ON documentos FOR UPDATE USING (auth.role() = 'service_role');
CREATE POLICY "documentos_delete_service" ON documentos FOR DELETE USING (auth.role() = 'service_role');

DROP POLICY IF EXISTS "pagos_select_propio"   ON pagos;
DROP POLICY IF EXISTS "pagos_insert_service"  ON pagos;
DROP POLICY IF EXISTS "pagos_update_service"  ON pagos;
CREATE POLICY "pagos_select_propio"  ON pagos FOR SELECT USING (usuario_id = auth.uid() OR auth.role() = 'service_role');
CREATE POLICY "pagos_insert_service" ON pagos FOR INSERT WITH CHECK (auth.role() = 'service_role');
CREATE POLICY "pagos_update_service" ON pagos FOR UPDATE USING (auth.role() = 'service_role');

DROP POLICY IF EXISTS "suscripciones_select_propio"  ON suscripciones_abogados;
DROP POLICY IF EXISTS "suscripciones_insert_service" ON suscripciones_abogados;
DROP POLICY IF EXISTS "suscripciones_update_service" ON suscripciones_abogados;
CREATE POLICY "suscripciones_select_propio"  ON suscripciones_abogados FOR SELECT USING (usuario_id = auth.uid() OR auth.role() = 'service_role');
CREATE POLICY "suscripciones_insert_service" ON suscripciones_abogados FOR INSERT WITH CHECK (auth.role() = 'service_role');
CREATE POLICY "suscripciones_update_service" ON suscripciones_abogados FOR UPDATE USING (auth.role() = 'service_role');
