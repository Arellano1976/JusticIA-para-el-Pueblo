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
 * - viaProcesal: información sobre la vía procesal para alimentos en ese estado.
 *   La vía varía por estado: sumaria civil, sumaria familiar, oral familiar,
 *   controversia del orden familiar, etc. El campo "nombreVia" es el que se usa
 *   en el proemio del escrito. La IA debe buscar y citar los artículos del CPC/CPF
 *   que la establecen.
 */
export interface LegislacionEstatal {
  leySustantiva: string;
  leyAdjetiva: string;
  tieneCodigoFamiliar: boolean;
  viaProcesal: {
    /** Nombre oficial de la vía tal como debe aparecer en el proemio */
    nombreVia: string;
    /** Nota orientativa para el prompt — describe la vía y qué buscar */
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
 * La vía procesal para alimentos VARÍA por estado:
 *  - La mayoría usa juicio sumario civil o familiar.
 *  - CDMX usa "Controversia del Orden Familiar".
 *  - Nuevo León, Coahuila y otros estados con reforma procesal
 *    pueden usar juicio oral familiar.
 * La IA debe buscar y citar los artículos concretos del CPC/CPF que
 * establecen la vía aplicable en cada estado.
 */
export const LEGISLACION_POR_ESTADO: Record<string, LegislacionEstatal> = {
  aguascalientes: {
    leySustantiva: 'Código Civil del Estado de Aguascalientes',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Aguascalientes',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Aguascalientes que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
    articulosAlimentos: 'IMPORTANTE — ARTÍCULOS VIGENTES EN AGUASCALIENTES: Las disposiciones sobre alimentos en el Código Civil del Estado de Aguascalientes se encuentran en el LIBRO TERCERO (Del Derecho Familiar), TÍTULO VI (De los Alimentos), a partir del ARTÍCULO 323. Los artículos 303 y 311 fueron derogados en la reforma al Código Civil. NUNCA cites artículos anteriores al 323 para fundamentar la obligación alimentaria en Aguascalientes.',
  },
  baja_california: {
    leySustantiva: 'Código Civil del Estado de Baja California',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Baja California',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Baja California que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  baja_california_sur: {
    leySustantiva: 'Código Civil del Estado de Baja California Sur',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Baja California Sur',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Baja California Sur que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  campeche: {
    leySustantiva: 'Código Civil del Estado de Campeche',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Campeche',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Campeche que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  chiapas: {
    leySustantiva: 'Código Civil del Estado de Chiapas',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Chiapas',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Chiapas que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  chihuahua: {
    leySustantiva: 'Código Civil del Estado de Chihuahua',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Chihuahua',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Chihuahua que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  ciudad_de_mexico: {
    leySustantiva: 'Código Civil para el Distrito Federal (vigente en la Ciudad de México)',
    leyAdjetiva: 'Código de Procedimientos Civiles para el Distrito Federal (vigente en la Ciudad de México)',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Controversia del Orden Familiar',
      nota: 'En la Ciudad de México las demandas de alimentos se tramitan como CONTROVERSIA DEL ORDEN FAMILIAR conforme al Código de Procedimientos Civiles para el Distrito Federal (vigente en CDMX). Busca los artículos del CPCDF que regulan las controversias del orden familiar y su tramitación (competencia, admisión, audiencias, pensión provisional).',
    },
  },
  coahuila: {
    leySustantiva: 'Código Civil del Estado de Coahuila de Zaragoza',
    leyAdjetiva: 'Código Procesal Civil del Estado de Coahuila de Zaragoza',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Oral Familiar',
      nota: 'Coahuila cuenta con un Código Procesal Civil Familiar con sistema oral. La demanda de alimentos se tramita por la VÍA ORAL FAMILIAR. Busca los artículos del Código Procesal Civil del Estado de Coahuila de Zaragoza que establecen el juicio oral familiar y su aplicación a controversias de alimentos.',
    },
  },
  colima: {
    leySustantiva: 'Código Civil del Estado de Colima',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Colima',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Colima que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  durango: {
    leySustantiva: 'Código Familiar del Estado de Durango',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Durango',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Durango tiene Código Familiar autónomo. La demanda de alimentos se tramita en la VÍA SUMARIA FAMILIAR. Busca los artículos del Código de Procedimientos Familiares del Estado de Durango que establecen el juicio sumario familiar y su aplicación a controversias de alimentos.',
    },
  },
  estado_de_mexico: {
    leySustantiva: 'Código Civil del Estado de México',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de México',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC del Estado de México que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  guanajuato: {
    leySustantiva: 'Código Civil del Estado de Guanajuato',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Guanajuato',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Guanajuato que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  guerrero: {
    leySustantiva: 'Código Civil del Estado de Guerrero',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Guerrero',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Guerrero que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  hidalgo: {
    leySustantiva: 'Ley para la Familia del Estado de Hidalgo',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Hidalgo',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Hidalgo tiene legislación familiar autónoma. La demanda de alimentos se tramita en la VÍA SUMARIA FAMILIAR. Busca los artículos del Código de Procedimientos Familiares del Estado de Hidalgo que establecen el juicio sumario familiar y su aplicación a controversias de alimentos.',
    },
  },
  jalisco: {
    leySustantiva: 'Código Civil del Estado de Jalisco',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Jalisco',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Jalisco que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  michoacan: {
    leySustantiva: 'Código Familiar del Estado de Michoacán de Ocampo',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Michoacán',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'Michoacán tiene Código Familiar autónomo pero usa el CPC como ley adjetiva. La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Michoacán que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  morelos: {
    leySustantiva: 'Código Familiar del Estado de Morelos',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Morelos',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Morelos tiene Código Familiar y Código de Procedimientos Familiares autónomos. La demanda de alimentos se tramita en la VÍA SUMARIA FAMILIAR. Busca los artículos del Código de Procedimientos Familiares del Estado de Morelos que establecen el juicio sumario familiar y su aplicación a controversias de alimentos.',
    },
  },
  nayarit: {
    leySustantiva: 'Código Civil del Estado de Nayarit',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Nayarit',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Nayarit que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  nuevo_leon: {
    leySustantiva: 'Código Civil del Estado de Nuevo León',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Nuevo León',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Oral Familiar',
      nota: 'Nuevo León reformó su CPC en 2014 e introdujo el sistema oral para materia familiar. La demanda de alimentos se tramita por la VÍA ORAL FAMILIAR. Busca los artículos del Código de Procedimientos Civiles del Estado de Nuevo León que establecen el juicio oral familiar y su aplicación a controversias de alimentos.',
    },
  },
  oaxaca: {
    leySustantiva: 'Código Civil del Estado de Oaxaca',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Oaxaca',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Oaxaca que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  puebla: {
    leySustantiva: 'Código Civil del Estado de Puebla',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Puebla',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Puebla que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  queretaro: {
    leySustantiva: 'Código Civil del Estado de Querétaro',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Querétaro',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Querétaro que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  quintana_roo: {
    leySustantiva: 'Código Civil del Estado de Quintana Roo',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Quintana Roo',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Quintana Roo que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  san_luis_potosi: {
    leySustantiva: 'Código Familiar del Estado de San Luis Potosí',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de San Luis Potosí',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'San Luis Potosí tiene Código Familiar autónomo pero usa el CPC como ley adjetiva. La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de San Luis Potosí que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  sinaloa: {
    leySustantiva: 'Código Familiar del Estado de Sinaloa',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Sinaloa',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Sinaloa tiene Código Familiar y Código de Procedimientos Familiares autónomos. La demanda de alimentos se tramita en la VÍA SUMARIA FAMILIAR. Busca los artículos del Código de Procedimientos Familiares del Estado de Sinaloa que establecen el juicio sumario familiar y su aplicación a controversias de alimentos.',
    },
  },
  sonora: {
    leySustantiva: 'Código de Familia del Estado de Sonora',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Sonora',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'Sonora tiene Código de Familia autónomo pero usa el CPC como ley adjetiva. La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Sonora que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  tabasco: {
    leySustantiva: 'Código Civil del Estado de Tabasco',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Tabasco',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Tabasco que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  tamaulipas: {
    leySustantiva: 'Código Civil del Estado de Tamaulipas',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Tamaulipas',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Tamaulipas que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  tlaxcala: {
    leySustantiva: 'Código Civil del Estado de Tlaxcala',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Tlaxcala',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Tlaxcala que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  veracruz: {
    leySustantiva: 'Código Civil del Estado de Veracruz de Ignacio de la Llave',
    leyAdjetiva: 'Código de Procedimientos Civiles del Estado de Veracruz',
    tieneCodigoFamiliar: false,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: 'La demanda de alimentos se tramita en la VÍA SUMARIA CIVIL. Busca los artículos del CPC de Veracruz que establecen el juicio sumario y su aplicación a controversias de alimentos.',
    },
  },
  yucatan: {
    leySustantiva: 'Código de Familia del Estado de Yucatán',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Yucatán',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Yucatán tiene Código de Familia y Código de Procedimientos Familiares autónomos. La demanda de alimentos se tramita en la VÍA SUMARIA FAMILIAR. Busca los artículos del Código de Procedimientos Familiares del Estado de Yucatán que establecen el juicio sumario familiar y su aplicación a controversias de alimentos.',
    },
  },
  zacatecas: {
    leySustantiva: 'Código Familiar del Estado de Zacatecas',
    leyAdjetiva: 'Código de Procedimientos Familiares del Estado de Zacatecas',
    tieneCodigoFamiliar: true,
    viaProcesal: {
      nombreVia: 'Juicio Sumario Familiar',
      nota: 'Zacatecas tiene Código Familiar y Código de Procedimientos Familiares autónomos. La demanda de alimentos se tramita en la VÍA SUMARIA FAMILIAR. Busca los artículos del Código de Procedimientos Familiares del Estado de Zacatecas que establecen el juicio sumario familiar y su aplicación a controversias de alimentos.',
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
    viaProcesal: {
      nombreVia: 'Juicio Sumario Civil',
      nota: `La demanda de alimentos generalmente se tramita en la VÍA SUMARIA CIVIL. Verifica y busca los artículos de la legislación procesal de ${nombre} que establecen la vía para controversias de alimentos.`,
    },
  };
}
