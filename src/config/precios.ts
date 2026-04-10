// Precios de escritos legales en centavos MXN

export type NivelComplejidad = 'simple' | 'medio' | 'complejo';

export interface PrecioEscrito {
  tipoEscrito: string;
  precioCentavos: number;
  nivel: NivelComplejidad;
}

/** Precio mensual del plan para abogados en centavos MXN ($499 MXN) */
export const PLAN_ABOGADOS_PRECIO = 49900;

const PRECIO_SIMPLE = 24900; // $249 MXN
const PRECIO_MEDIO = 49900; // $499 MXN
const PRECIO_COMPLEJO = 89900; // $899 MXN

const PRECIOS: PrecioEscrito[] = [
  // ── Simples ($249 MXN) ─────────────────────────────────
  { tipoEscrito: 'denuncia_mp', precioCentavos: PRECIO_SIMPLE, nivel: 'simple' },
  { tipoEscrito: 'demanda_alimentos', precioCentavos: PRECIO_SIMPLE, nivel: 'simple' },

  // ── Medios ($499 MXN) ──────────────────────────────────
  { tipoEscrito: 'divorcio_voluntario', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },
  { tipoEscrito: 'contestacion_demanda', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },
  { tipoEscrito: 'recurso_apelacion', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },
  { tipoEscrito: 'guardia_custodia', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },
  { tipoEscrito: 'pension_adulto_mayor', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },

  // ── Complejos ($899 MXN) ───────────────────────────────
  { tipoEscrito: 'amparo_indirecto_penal', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'amparo_indirecto_familiar', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'recurso_revision_amparo', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'queja', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'querella', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
];

export { PRECIOS };

/**
 * Obtiene el precio en centavos MXN para un tipo de escrito.
 * Lanza un error si el tipo de escrito no existe en el catálogo.
 */
export function getPrecio(tipoEscrito: string): number {
  const entrada = PRECIOS.find((p) => p.tipoEscrito === tipoEscrito);
  if (!entrada) {
    throw new Error(`Tipo de escrito no encontrado en catálogo de precios: "${tipoEscrito}"`);
  }
  return entrada.precioCentavos;
}

/**
 * Formatea una cantidad en centavos MXN a un string legible.
 * Ejemplo: 24900 → "$249 MXN", 49950 → "$499.50 MXN"
 */
export function formatPrecioMXN(centavos: number): string {
  const pesos = centavos / 100;
  const formatted = pesos % 1 === 0 ? pesos.toFixed(0) : pesos.toFixed(2);
  return `$${formatted} MXN`;
}
