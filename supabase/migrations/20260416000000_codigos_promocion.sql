-- Promo codes table
CREATE TABLE codigos_promocion (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo text UNIQUE NOT NULL,
  descuento_porcentaje int NOT NULL CHECK (descuento_porcentaje > 0 AND descuento_porcentaje <= 100),
  max_usos int NULL,
  usos_actuales int NOT NULL DEFAULT 0,
  solo_primer_documento boolean NOT NULL DEFAULT true,
  activo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NULL
);

-- Promo code usage tracking table
CREATE TABLE usos_codigo (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo_id uuid NOT NULL REFERENCES codigos_promocion(id) ON DELETE CASCADE,
  usuario_id uuid NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  documento_id uuid NOT NULL REFERENCES documentos(id) ON DELETE CASCADE,
  descuento_aplicado int NOT NULL CHECK (descuento_aplicado > 0 AND descuento_aplicado <= 100),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_codigos_promocion_codigo ON codigos_promocion(codigo);
CREATE INDEX idx_usos_codigo_usuario ON usos_codigo(usuario_id);
CREATE INDEX idx_usos_codigo_codigo ON usos_codigo(codigo_id);

-- Unique constraint: one code per user per document
CREATE UNIQUE INDEX idx_usos_codigo_unique ON usos_codigo(codigo_id, usuario_id, documento_id);

-- RLS
ALTER TABLE codigos_promocion ENABLE ROW LEVEL SECURITY;
ALTER TABLE usos_codigo ENABLE ROW LEVEL SECURITY;

-- codigos_promocion: allow read for authenticated users (to validate codes), write only via service role
CREATE POLICY "Allow read codigos_promocion for all authenticated"
  ON codigos_promocion
  FOR SELECT
  USING (true);

-- usos_codigo: users can read their own usage, insert handled via service role
CREATE POLICY "Allow read own usos_codigo"
  ON usos_codigo
  FOR SELECT
  USING (auth.uid() = usuario_id);

CREATE POLICY "Allow insert usos_codigo via service role"
  ON usos_codigo
  FOR INSERT
  WITH CHECK (true);
