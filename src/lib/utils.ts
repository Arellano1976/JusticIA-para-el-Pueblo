/**
 * Formatea una cantidad en centavos MXN a un string con formato de moneda.
 * Ejemplo: 24900 -> "$249.00 MXN"
 */
export function formatPrecioMXN(centavos: number): string {
  const pesos = centavos / 100;
  return `$${pesos.toFixed(2)} MXN`;
}

/**
 * Formatea una fecha a formato legible en español mexicano.
 * Ejemplo: "2026-04-10" -> "10 de abril de 2026"
 */
export function formatFecha(fecha: string | Date): string {
  const meses = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
  ];

  const date = typeof fecha === 'string' ? new Date(fecha) : fecha;
  const dia = date.getUTCDate();
  const mes = meses[date.getUTCMonth()];
  const anio = date.getUTCFullYear();

  return `${dia} de ${mes} de ${anio}`;
}

/**
 * Convierte un string a formato slug URL-friendly.
 * Ejemplo: "Demanda de Alimentos" -> "demanda-de-alimentos"
 */
export function slugify(text: string): string {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')   // Remove non-alphanumeric chars
    .replace(/[\s_]+/g, '-')         // Replace spaces/underscores with hyphens
    .replace(/-+/g, '-')             // Collapse multiple hyphens
    .replace(/^-|-$/g, '');          // Remove leading/trailing hyphens
}

/**
 * Combina clases CSS condicionalmente.
 * Ejemplo: cn('base', isActive && 'active', undefined) -> "base active"
 */
export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
