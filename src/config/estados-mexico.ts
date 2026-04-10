// Los 32 estados de la República Mexicana

export interface EstadoMexico {
  id: string;
  nombre: string;
  abreviatura: string;
}

export const ESTADOS_MEXICO: EstadoMexico[] = [
  { id: 'aguascalientes', nombre: 'Aguascalientes', abreviatura: 'Ags.' },
  { id: 'baja_california', nombre: 'Baja California', abreviatura: 'B.C.' },
  { id: 'baja_california_sur', nombre: 'Baja California Sur', abreviatura: 'B.C.S.' },
  { id: 'campeche', nombre: 'Campeche', abreviatura: 'Camp.' },
  { id: 'chiapas', nombre: 'Chiapas', abreviatura: 'Chis.' },
  { id: 'chihuahua', nombre: 'Chihuahua', abreviatura: 'Chih.' },
  { id: 'ciudad_de_mexico', nombre: 'Ciudad de México', abreviatura: 'CDMX' },
  { id: 'coahuila', nombre: 'Coahuila de Zaragoza', abreviatura: 'Coah.' },
  { id: 'colima', nombre: 'Colima', abreviatura: 'Col.' },
  { id: 'durango', nombre: 'Durango', abreviatura: 'Dgo.' },
  { id: 'estado_de_mexico', nombre: 'Estado de México', abreviatura: 'Edoméx.' },
  { id: 'guanajuato', nombre: 'Guanajuato', abreviatura: 'Gto.' },
  { id: 'guerrero', nombre: 'Guerrero', abreviatura: 'Gro.' },
  { id: 'hidalgo', nombre: 'Hidalgo', abreviatura: 'Hgo.' },
  { id: 'jalisco', nombre: 'Jalisco', abreviatura: 'Jal.' },
  { id: 'michoacan', nombre: 'Michoacán de Ocampo', abreviatura: 'Mich.' },
  { id: 'morelos', nombre: 'Morelos', abreviatura: 'Mor.' },
  { id: 'nayarit', nombre: 'Nayarit', abreviatura: 'Nay.' },
  { id: 'nuevo_leon', nombre: 'Nuevo León', abreviatura: 'N.L.' },
  { id: 'oaxaca', nombre: 'Oaxaca', abreviatura: 'Oax.' },
  { id: 'puebla', nombre: 'Puebla', abreviatura: 'Pue.' },
  { id: 'queretaro', nombre: 'Querétaro', abreviatura: 'Qro.' },
  { id: 'quintana_roo', nombre: 'Quintana Roo', abreviatura: 'Q. Roo' },
  { id: 'san_luis_potosi', nombre: 'San Luis Potosí', abreviatura: 'S.L.P.' },
  { id: 'sinaloa', nombre: 'Sinaloa', abreviatura: 'Sin.' },
  { id: 'sonora', nombre: 'Sonora', abreviatura: 'Son.' },
  { id: 'tabasco', nombre: 'Tabasco', abreviatura: 'Tab.' },
  { id: 'tamaulipas', nombre: 'Tamaulipas', abreviatura: 'Tamps.' },
  { id: 'tlaxcala', nombre: 'Tlaxcala', abreviatura: 'Tlax.' },
  { id: 'veracruz', nombre: 'Veracruz de Ignacio de la Llave', abreviatura: 'Ver.' },
  { id: 'yucatan', nombre: 'Yucatán', abreviatura: 'Yuc.' },
  { id: 'zacatecas', nombre: 'Zacatecas', abreviatura: 'Zac.' },
];

/**
 * Busca un estado por su id (slug).
 * Devuelve undefined si no se encuentra.
 */
export function getEstadoById(id: string): EstadoMexico | undefined {
  return ESTADOS_MEXICO.find((e) => e.id === id);
}
