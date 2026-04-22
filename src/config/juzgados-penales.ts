/**
 * Denominaciones correctas de Juzgados Penales por estado
 * Basado en las Leyes Orgánicas del Poder Judicial de cada entidad
 */

export interface JuzgadoPenal {
  denominacion: string;
  ejemplo: string;
}

const JUZGADOS_PENALES: Record<string, JuzgadoPenal> = {
  aguascalientes: {
    denominacion: "Juzgado de Control y Juicio Oral en Materia Penal",
    ejemplo: "Juzgado Primero de Control y Juicio Oral en Materia Penal del Estado de Aguascalientes",
  },
  baja_california: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Sistema Penal Acusatorio del Partido Judicial de Mexicali, Baja California",
  },
  baja_california_sur: {
    denominacion: "Juzgado Penal del Sistema Acusatorio y Oral",
    ejemplo: "Juzgado Penal del Sistema Acusatorio y Oral del Distrito Judicial de La Paz, B.C.S.",
  },
  campeche: {
    denominacion: "Juzgado de Control del Sistema de Justicia Penal Acusatorio",
    ejemplo: "Juzgado de Control del Sistema de Justicia Penal Acusatorio del Primer Distrito Judicial de Campeche",
  },
  chiapas: {
    denominacion: "Juzgado de Control y Tribunal de Enjuiciamiento",
    ejemplo: "Juzgado de Control y Tribunal de Enjuiciamiento del Distrito Judicial de Tuxtla Gutiérrez, Chiapas",
  },
  chihuahua: {
    denominacion: "Juzgado de Garantía (Control) del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Garantía del Distrito Judicial Morelos, Chihuahua",
  },
  ciudad_de_mexico: {
    denominacion: "Juzgado de Control del Sistema Procesal Penal Acusatorio",
    ejemplo: "Juzgado Décimo de Control del Sistema Procesal Penal Acusatorio del Tribunal Superior de Justicia de la Ciudad de México",
  },
  coahuila: {
    denominacion: "Juzgado de Primera Instancia en Materia Penal del Sistema Acusatorio",
    ejemplo: "Juzgado de Primera Instancia en Materia Penal del Sistema Acusatorio del Distrito Judicial de Saltillo, Coahuila",
  },
  colima: {
    denominacion: "Juzgado de Control y Juicio Oral Penal",
    ejemplo: "Juzgado de Control y Juicio Oral Penal del Distrito Judicial de Colima",
  },
  durango: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Sistema Penal Acusatorio del Distrito Judicial de Durango",
  },
  estado_de_mexico: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Distrito Judicial de Toluca, Estado de México",
  },
  guanajuato: {
    denominacion: "Juzgado de Control y Juicio Oral en Materia Penal",
    ejemplo: "Juzgado de Control y Juicio Oral en Materia Penal del Partido Judicial de León, Guanajuato",
  },
  guerrero: {
    denominacion: "Juzgado de Control y Enjuiciamiento Penal",
    ejemplo: "Juzgado de Control y Enjuiciamiento Penal del Distrito Judicial de Tabares, Acapulco, Guerrero",
  },
  hidalgo: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Sistema Penal Acusatorio del Distrito Judicial de Pachuca, Hidalgo",
  },
  jalisco: {
    denominacion: "Juzgado Especializado en Control, Enjuiciamiento y Justicia Integral para Adolescentes",
    ejemplo: "Juzgado Séptimo Especializado en Control, Enjuiciamiento, Justicia Integral para Adolescentes, Adscritos al Centro de Justicia Penal del Primer Distrito Judicial en Tonalá, Jalisco",
  },
  michoacan: {
    denominacion: "Juzgado de Control y Juicio Oral Penal",
    ejemplo: "Juzgado de Control y Juicio Oral Penal del Distrito Judicial de Morelia, Michoacán",
  },
  morelos: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Sistema Penal Acusatorio del Primer Distrito Judicial de Cuernavaca, Morelos",
  },
  nayarit: {
    denominacion: "Juzgado de Primera Instancia Mixto Penal del Sistema Acusatorio",
    ejemplo: "Juzgado de Primera Instancia Mixto Penal del Primer Partido Judicial de Tepic, Nayarit",
  },
  nuevo_leon: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Distrito Judicial de Monterrey, Nuevo León",
  },
  oaxaca: {
    denominacion: "Juzgado de Control y Juicio Oral del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control y Juicio Oral del Distrito Judicial del Centro, Oaxaca",
  },
  puebla: {
    denominacion: "Juzgado de Control y Juicio Oral en Materia Penal",
    ejemplo: "Juzgado de Control y Juicio Oral en Materia Penal del Distrito Judicial de Puebla",
  },
  queretaro: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio y Oral",
    ejemplo: "Juzgado de Control del Sistema Penal Acusatorio y Oral del Distrito Judicial de Querétaro",
  },
  quintana_roo: {
    denominacion: "Juzgado Oral Penal del Sistema Acusatorio",
    ejemplo: "Juzgado Oral Penal del Distrito Judicial de Benito Juárez, Quintana Roo",
  },
  san_luis_potosi: {
    denominacion: "Juzgado de Control y Juicio Oral Penal",
    ejemplo: "Juzgado de Control y Juicio Oral Penal del Distrito Judicial de San Luis Potosí",
  },
  sinaloa: {
    denominacion: "Juzgado de Primera Instancia del Ramo Penal del Sistema Acusatorio",
    ejemplo: "Juzgado de Primera Instancia del Ramo Penal del Distrito Judicial de Culiacán, Sinaloa",
  },
  sonora: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Distrito Judicial de Hermosillo, Sonora",
  },
  tabasco: {
    denominacion: "Juzgado de Control y Tribunal de Enjuiciamiento Penal",
    ejemplo: "Juzgado de Control y Tribunal de Enjuiciamiento del Distrito Judicial del Centro, Tabasco",
  },
  tamaulipas: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Distrito Judicial de Reynosa, Tamaulipas",
  },
  tlaxcala: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Distrito Judicial de Tlaxcala",
  },
  veracruz: {
    denominacion: "Juzgado de Control y Juicio Oral en Materia Penal",
    ejemplo: "Juzgado de Control y Juicio Oral del Distrito Judicial de Xalapa, Veracruz",
  },
  yucatan: {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Primer Departamento Judicial de Mérida, Yucatán",
  },
  zacatecas: {
    denominacion: "Juzgado de Control y Juicio Oral Penal",
    ejemplo: "Juzgado de Control y Juicio Oral del Distrito Judicial de Zacatecas",
  },
};

export function getJuzgadoPenal(estado: string): JuzgadoPenal {
  return JUZGADOS_PENALES[estado] || {
    denominacion: "Juzgado de Control del Sistema Penal Acusatorio",
    ejemplo: "Juzgado de Control del Sistema Penal Acusatorio de tu localidad",
  };
}

export function getDenominacionJuzgado(estado: string): string {
  const juzgado = JUZGADOS_PENALES[estado];
  return juzgado?.denominacion || "Juzgado de Control del Sistema Penal Acusatorio";
}

export function getEjemploJuzgado(estado: string): string {
  const juzgado = JUZGADOS_PENALES[estado];
  return juzgado?.ejemplo || "Juzgado de Control del Sistema Penal Acusatorio de tu localidad";
}
