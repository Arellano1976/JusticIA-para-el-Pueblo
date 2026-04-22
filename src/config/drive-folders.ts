// ─────────────────────────────────────────────────────────────────────────────
// Mapa de carpetas de Google Drive — JusticIA para el Pueblo
// IDs reales de carpetas organizadas por estado y materia
// ─────────────────────────────────────────────────────────────────────────────

/** ID de la carpeta raíz de legislación en Google Drive */
export const DRIVE_FOLDER_RAIZ = '1o4LIvvZcap8hlGuYNi9W9Ts8j6NVQfZ8';

/**
 * IDs de carpetas de legislación estatal en Google Drive.
 * La llave es el nombre del estado en minúsculas con guiones bajos.
 */
export const DRIVE_FOLDERS: Record<string, string> = {
  // ── 32 estados ──────────────────────────────────────────────────────────────
  aguascalientes:     '1qfTdSreLIwfNWZfKy4i8c21gUIRpK_91',
  baja_california:    '1DjtLpWQKivrTyR1aVpipYy1CooWZF5SR',
  baja_california_sur:'1GCQmazCZGKMfUV4MsLTPhsUMHK73pup7',
  campeche:           '1Fz2TiwzusevKrlYJ-zYIVD6ELpcHwvzF',
  cdmx:               '148d8HkpYbMEwEISMvKG4YN0bitJViyLg',
  ciudad_de_mexico:   '148d8HkpYbMEwEISMvKG4YN0bitJViyLg', // alias
  chiapas:            '1sxerf6FjryQXPMw4bU15lSk-MmmA0Fk9',
  chihuahua:          '1d75nMMC-SFi6raxPqy9U-DPx3Fkon_dK',
  coahuila:           '15_jSiQAu3lwzfecj0DWJfTbCdCZpj64F',
  colima:             '1hbpu_pBp-ixq9vNiwbI5GPx93X4kuyR4',
  durango:            '1cx7F-yBj303nyPHHTNJ1AaFnF8URvUck',
  estado_de_mexico:   '1N2a3dm7v8Z5qmF5dgfJdq8Q43X0ofzcQ',
  guanajuato:         '1xqAMt18MfYgYsMFKFEvVbLJGdPa9JTAr',
  guerrero:           '1qLu6Tio5LNP8WGxtEHHVaBUjwmEqhMUr',
  hidalgo:            '1edDk44RRhy-370y5X30HEKkSBdJhF8Ns',
  jalisco:            '1YFx1I5LCvaFg7xq4-HYCEBGkzB72SDB1',
  michoacan:          '1r_m1CF4wmsKzonesIyh8LrF7lhGaRwHz',
  morelos:            '1rnZJnQcKPe1TqUVWhIJQwDRN8Ds3SoiW',
  nayarit:            '1jQIc9oy2MRni8QALzFpBVJIN6IRj54KY',
  nuevo_leon:         '1UlfXK8v7iD_S3tN9UutIMagtRLeXzN2Z',
  oaxaca:             '122FLLvl58ljaAXOOQDS2Hrootlt1afGn',
  puebla:             '1lnMe6t_xUXfNMYRybRgKJZB35jXdPGDR',
  queretaro:          '1lT68Zfi-hWBT9WEotIu8c2tAItWX22Ea',
  quintana_roo:       '1dSVtXyT6LipSwpBnbCagh4xmjJ9o8njt',
  san_luis_potosi:    '114o3hN-7Du-y3sY8j-NpzlvOtQf-3bua',
  sinaloa:            '1wa-TwPAMp8k-l24G7LPQu3h08pIA8Sc-',
  sonora:             '1nnUSofRjd8pXEUrwKOxOoZdNFJyVOpU0',
  tabasco:            '1GwZGDP-jyXUdv9MZaCJY-_lCK2VcMn1W',
  tamaulipas:         '1xqVAjsSmOa3HvEKbEpZc5sw92qcJF7QI',
  tlaxcala:           '1L3Dev2MymbVEmognj8u9cAxspVDFOj4k',
  veracruz:           '1Ls4Ldniz9quuNvYoSDVPA_19yzfjoVIz',
  yucatan:            '1M5Sd7MZRYQ_xk9GKwZro6IIRiWaeJbzt',
  zacatecas:          '1gYKWLUaamlrnqHkvU1YKvsYrCpywApTd',
  // ── Especiales ──────────────────────────────────────────────────────────────
  federal:            '1nanSThKSJu2a9Inr1fQ79ccPCpLLDI-H',
  jurisprudencia:     '1E7T0mxHDch6vnCIA_4Q3Tqxs2XShYXqd',
};

/**
 * IDs de carpetas de jurisprudencia clasificadas por materia.
 */
export const DRIVE_JURISPRUDENCIA: Record<string, string> = {
  civil:          '1l9rYfMc9Yd92uka6IG7N9sW-_owjiX5j',
  familiar:       '1X132gDki3sfS4gTTCyP1WLcWO_U2isOk',
  penal:          '12IOQlwgICHcCbKDirwSe0FbjOgWyzCne',
  laboral:        '1y3IOlcRtYMRtkRdWpTck4jRaBNLJGGfL',
  administrativa: '16H1w_dFAWk3AKxGENJxKSqeKamRj5fPg',
  mercantil:      '1P6ytnygi9rfn1GT_bYIEpNplJyvvyNl6',
  amparo:         '1LVSayQO3TmuirCDey62WZEJA_9QL99js',
};

/**
 * Palabras clave usadas para filtrar archivos por materia dentro de una
 * carpeta estatal. Permite seleccionar sólo los cuerpos normativos
 * relevantes para el tipo de escrito que se va a generar.
 */
export const FILTROS_MATERIA: Record<string, string[]> = {
  familiar: ['civil', 'familiar', 'procedimientos', 'familia'],
  penal:    ['penal', 'fiscal', 'fiscalia'],
  civil:    ['civil', 'procedimientos', 'mercantil'],
  amparo:   ['amparo', 'poder_judicial', 'organica'],
  laboral:  ['laboral', 'trabajo', 'lft'],
};

/**
 * Palabras clave para filtrar legislación federal por materia.
 */
export const FILTROS_FEDERAL: Record<string, string[]> = {
  familiar: ['cncpf', 'civil_federal'],
  penal:    ['cnpp'],
  civil:    ['civil_federal', 'cncpf'],
  amparo:   ['amparo'],
  laboral:  ['lft', 'laboral'],
};

/**
 * Normaliza el nombre de un estado para usarlo como llave en DRIVE_FOLDERS.
 * Ejemplo: "Ciudad de México" → "cdmx", "Nuevo León" → "nuevo_leon"
 */
export function normalizarEstado(estado: string): string {
  return estado
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita acentos
    .replace(/ciudad de mexico/g, 'cdmx')
    .replace(/\s+/g, '_');
}
