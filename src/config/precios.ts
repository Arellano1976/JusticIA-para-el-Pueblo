// Precios de escritos legales en centavos MXN

export type NivelComplejidad = 'simple' | 'medio' | 'complejo';

export interface PrecioEscrito {
  tipoEscrito: string;
  precioCentavos: number;
  nivel: NivelComplejidad;
}

/** Precio mensual del Plan Mensual en centavos MXN ($499 MXN) — documentos ilimitados */
export const PLAN_MENSUAL_PRECIO = 49900;

const PRECIO_SIMPLE = 49800; // $498 MXN
const PRECIO_MEDIO = 99800; // $998 MXN
const PRECIO_COMPLEJO = 179800; // $1,798 MXN

const PRECIOS: PrecioEscrito[] = [
  // ── Simples ($498 MXN) ─────────────────────────────────
  { tipoEscrito: 'denuncia_mp', precioCentavos: PRECIO_SIMPLE, nivel: 'simple' },

  // ── Demanda de alimentos ($998 MXN) ───────────────────
  { tipoEscrito: 'demanda_alimentos', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },

  // ── Medios ($998 MXN) ──────────────────────────────────
  { tipoEscrito: 'divorcio_voluntario', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },
  { tipoEscrito: 'contestacion_demanda', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'recurso_apelacion', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },
  { tipoEscrito: 'guardia_custodia', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },
  { tipoEscrito: 'pension_adulto_mayor', precioCentavos: PRECIO_MEDIO, nivel: 'medio' },

  // ── Complejos ($1,798 MXN) ────────────────────────────
  { tipoEscrito: 'amparo_indirecto_penal', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'amparo_indirecto_familiar', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'recurso_revision_amparo', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'queja', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
  { tipoEscrito: 'querella', precioCentavos: PRECIO_SIMPLE, nivel: 'simple' },
  { tipoEscrito: 'amparo_indirecto_laboral', precioCentavos: PRECIO_COMPLEJO, nivel: 'complejo' },
];

export { PRECIOS };

// Precio de revisión por abogado en centavos MXN ($30 MXN por página)
export const PRECIO_REVISION_ABOGADO_POR_PAGINA = 3000;

// ── Promoción Agosto–Septiembre 2026 ──────────────────────
/** Código promocional vigente durante la promoción */
export const PROMO_CODIGO = 'PRUEBA';

/** Inicio y fin de la promoción (horario de la Ciudad de México, UTC-6) */
export const PROMO_INICIO = new Date('2026-08-01T00:00:00-06:00');
export const PROMO_FIN = new Date('2026-09-30T23:59:59-06:00');

/**
 * Indica si la promoción "Gratis con el código PRUEBA" está vigente.
 * Al terminar septiembre de 2026, la página vuelve sola a los precios normales.
 */
export function isPromoActiva(fecha: Date = new Date()): boolean {
  return fecha >= PROMO_INICIO && fecha <= PROMO_FIN;
}

/**
 * Obtiene el precio en centavos MXN para un tipo de escrito.
 * Retorna 0 si el tipo de escrito no tiene precio definido (próximamente).
 */
export function getPrecio(tipoEscrito: string): number {
  const entrada = PRECIOS.find((p) => p.tipoEscrito === tipoEscrito);
  if (!entrada) {
    return 0;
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
