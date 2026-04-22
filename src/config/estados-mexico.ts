// Los 32 estados de la República Mexicana
// Incluye información sobre la legislación aplicable en materia familiar

export interface EstadoMexico {
  id: string;
  nombre: string;
  abreviatura: string;
}

/**
 * Información de legislación estatal para materia familiar / alimentos.
 * - leySustantiva: nombre oficial de la ley que regula alimentos (Código Familiar o Código Civil)
 * - leyAdjetiva: nombre oficial de la ley procesal (Código de Procedimientos Civiles o Familiares)
 * - tieneCodigoFamiliar: true si el estado tiene un Código Familiar autónomo
 * - viaSumaria: información sobre la vía sumaria para alimentos en ese estado
 */
export interface LegislacionEstatal {
  leySustantiva: string;
  leyAdjetiva: string;
  tieneCodigoFamiliar: boolean;
  viaSumaria: {
    nombreVia: string;
    nota: string;
  };
  /**
   * Nota crítica sobre artículos de alimentos vigentes en este estado.
   * Se inyecta directamente en el prompt para evitar que el modelo cite
   * artículos derogados. Solo presente cuando se conocen los artículos exactos.
   */
  articulosAlimentos?: string;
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
 * Mapeo de legislación estatal en materia familiar.
 * Cada estado tiene su propia ley sustantiva (Código Civil o Código Familiar)
 * y su propia ley adjetiva (Código de Procedimientos Civiles/Familiares).
 *
 * IMPORTANTE: La demanda de alimentos se tramita SIEMPRE por la VÍA SUMARIA.
 * Cada estado regula esta vía en su CPC/CPF bajo distintos artículos.
 * Cuando no se tiene certeza del artículo exacto, se usa un placeholder
 * para evitar citar artículos incorrectos.
 */
export const LEGISLACION_POR_ESTADO: Record<string, LegislacionEstatal> = {
  aguascalientes: {
    leySustantiva: 'Código Civil del Estado de Aguascalientes',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Aguascalientes',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Aguascalientes.',
    },
    articulosAlimentos: 'IMPORTANTE — ARTÍCULOS VIGENTES EN AGUASCALIENTES: Las disposiciones sobre alimentos en el Código Civil del Estado de Aguascalientes se encuentran en el LIBRO TERCERO (Del Derecho Familiar), TÍTULO VI (De los Alimentos), a partir del ARTÍCULO 323. Los artículos 303 y 311 fueron derogados en la reforma al Código Civil. NUNCA cites artículos anteriores al 323 para fundamentar la obligación alimentaria en Aguascalientes.',
  },
  baja_california: {
    leySustantiva: 'Código Civil del Estado de Baja California',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Baja California',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Baja California.',
    },
  },
  baja_california_sur: {
    leySustantiva: 'Código Civil del Estado de Baja California Sur',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Baja California Sur',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Baja California Sur.',
    },
  },
  campeche: {
    leySustantiva: 'Código Civil del Estado de Campeche',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Campeche',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Campeche.',
    },
  },
  chiapas: {
    leySustantiva: 'Código Civil del Estado de Chiapas',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Chiapas',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Chiapas.',
    },
  },
  chihuahua: {
    leySustantiva: 'Código Civil del Estado de Chihuahua',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Chihuahua',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Chihuahua.',
    },
  },
  ciudad_de_mexico: {
    leySustantiva: 'Código Civil para el Distrito Federal (vigente en la Ciudad de México)',
    leyAdjetiva: 'Código de Procedimientos Civiles para el Distrito Federal (vigente en la Ciudad de México)',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Controversia del Orden Familiar — Vía Sumaria',
      nota: 'En la CDMX las controversias de alimentos se tramitan como controversia del orden familiar por la vía sumaria conforme al CPC del DF.',
    },
  },
  coahuila: {
    leySustantiva: 'Código Civil del Estado de Coahuila de Zaragoza',
    leyAdjetiva: 'Código Procesal Civil del Estado de Coahuila de Zaragoza',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al Código Procesal Civil de Coahuila.',
    },
  },
  colima: {
    leySustantiva: 'Código Civil del Estado de Colima',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Colima',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Colima.',
    },
  },
  durango: {
    leySustantiva: 'Código Familiar del Estado de Durango',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Durango',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Durango tiene Código Familiar autónomo. La demanda de alimentos se tramita por la vía sumaria conforme al Código de Procedimientos Familiares.',
    },
  },
  estado_de_mexico: {
    leySustantiva: 'Código Civil del Estado de México',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de México',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC del Estado de México.',
    },
  },
  guanajuato: {
    leySustantiva: 'Código Civil del Estado de Guanajuato',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Guanajuato',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Guanajuato.',
    },
  },
  guerrero: {
    leySustantiva: 'Código Civil del Estado de Guerrero',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Guerrero',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Guerrero.',
    },
  },
  hidalgo: {
    leySustantiva: 'Ley para la Familia del Estado de Hidalgo',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Hidalgo',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Hidalgo tiene legislación familiar autónoma. La demanda de alimentos se tramita por la vía sumaria conforme al Código de Procedimientos Familiares.',
    },
  },
  jalisco: {
    leySustantiva: 'Código Civil del Estado de Jalisco',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Jalisco',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Jalisco.',
    },
  },
  michoacan: {
    leySustantiva: 'Código Familiar del Estado de Michoacán de Ocampo',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Michoacán',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'Michoacán tiene Código Familiar autónomo. La demanda de alimentos se tramita por la vía sumaria conforme al CPC de Michoacán.',
    },
  },
  morelos: {
    leySustantiva: 'Código Familiar del Estado de Morelos',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Morelos',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Morelos tiene Código Familiar y Código de Procedimientos Familiares autónomos. La demanda de alimentos se tramita por la vía sumaria.',
    },
  },
  nayarit: {
    leySustantiva: 'Código Civil del Estado de Nayarit',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Nayarit',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Nayarit.',
    },
  },
  nuevo_leon: {
    leySustantiva: 'Código Civil del Estado de Nuevo León',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Nuevo León',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Nuevo León.',
    },
  },
  oaxaca: {
    leySustantiva: 'Código Civil del Estado de Oaxaca',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Oaxaca',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Oaxaca.',
    },
  },
  puebla: {
    leySustantiva: 'Código Civil del Estado de Puebla',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Puebla',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Puebla.',
    },
  },
  queretaro: {
    leySustantiva: 'Código Civil del Estado de Querétaro',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Querétaro',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Querétaro.',
    },
  },
  quintana_roo: {
    leySustantiva: 'Código Civil del Estado de Quintana Roo',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Quintana Roo',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Quintana Roo.',
    },
  },
  san_luis_potosi: {
    leySustantiva: 'Código Familiar del Estado de San Luis Potosí',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de San Luis Potosí',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'San Luis Potosí tiene Código Familiar autónomo. La demanda de alimentos se tramita por la vía sumaria conforme al CPC.',
    },
  },
  sinaloa: {
    leySustantiva: 'Código Familiar del Estado de Sinaloa',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Sinaloa',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Sinaloa tiene Código Familiar y Código de Procedimientos Familiares autónomos. La demanda de alimentos se tramita por la vía sumaria.',
    },
  },
  sonora: {
    leySustantiva: 'Código de Familia del Estado de Sonora',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Sonora',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'Sonora tiene Código de Familia autónomo. La demanda de alimentos se tramita por la vía sumaria conforme al CPC.',
    },
  },
  tabasco: {
    leySustantiva: 'Código Civil del Estado de Tabasco',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Tabasco',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Tabasco.',
    },
  },
  tamaulipas: {
    leySustantiva: 'Código Civil del Estado de Tamaulipas',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Tamaulipas',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Tamaulipas.',
    },
  },
  tlaxcala: {
    leySustantiva: 'Código Civil del Estado de Tlaxcala',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Tlaxcala',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Tlaxcala.',
    },
  },
  veracruz: {
    leySustantiva: 'Código Civil del Estado de Veracruz de Ignacio de la Llave',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Veracruz',
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La controversia de alimentos se tramita por la vía sumaria conforme al CPC de Veracruz.',
    },
  },
  yucatan: {
    leySustantiva: 'Código de Familia del Estado de Yucatán',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Yucatán',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Yucatán tiene Código de Familia y Código de Procedimientos Familiares autónomos. La demanda de alimentos se tramita por la vía sumaria.',
    },
  },
  zacatecas: {
    leySustantiva: 'Código Familiar del Estado de Zacatecas',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Zacatecas',
    tieneCodigoFamiliar: true,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Zacatecas tiene Código Familiar y Código de Procedimientos Familiares autónomos. La demanda de alimentos se tramita por la vía sumaria.',
    },
  },
};

/**
 * Busca un estado por su id (slug).
 * Devuelve undefined si no se encuentra.
 */
export function getEstadoById(id: string): EstadoMexico | undefined {
  return ESTADOS_MEXICO.find((e) => e.id === id);
}

/**
 * Obtiene la información de legislación estatal para un estado dado.
 * Si no existe el mapeo, devuelve valores genéricos.
 */
export function getLegislacionEstatal(id: string): LegislacionEstatal {
  const legislacion = LEGISLACION_POR_ESTADO[id];
  if (legislacion) return legislacion;

  const estado = getEstadoById(id);
  const nombre = estado?.nombre ?? id;
  return {
    leySustantiva: `Código Civil del Estado de ${nombre}`,
    leyAdjetiva: `Código de Procedimientos Civiles del Estado de ${nombre}`,
    tieneCodigoFamiliar: false,
    viaSumaria: {
      nombreVia: 'Juicio Sumario Civil',
      nota: `La controversia de alimentos se tramita por la vía sumaria conforme a la legislación procesal de ${nombre}.`,
    },
  };
}
