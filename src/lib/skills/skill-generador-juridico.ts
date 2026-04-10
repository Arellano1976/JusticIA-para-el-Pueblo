// Skill principal: Generador de documentos juridicos mexicanos
// Orquesta la generacion de escritos legales usando IA

import { getEstadoById } from '@/config/estados-mexico';

// ─── Interfaces ──────────────────────────────────────────────

export interface DatosDocumento {
  tipoEscrito: string;
  estadoRepublica: string;
  datosFormulario: Record<string, any>;
}

export interface DocumentoGenerado {
  textoCompleto: string;
  autoridad: string;
  materia: string;
  fundamentoLegal: string[];
}

// ─── Mapeo de autoridades por materia y estado ───────────────

/**
 * Estados que usan nomenclatura "Juzgado de Primera Instancia" en materia familiar.
 * La mayoria de los estados usan "Juzgado Familiar" pero algunos usan el nombre largo.
 */
const ESTADOS_PRIMERA_INSTANCIA_FAMILIAR = new Set([
  'estado_de_mexico',
  'guerrero',
  'oaxaca',
  'chiapas',
  'tabasco',
  'veracruz',
  'hidalgo',
  'tlaxcala',
  'nayarit',
]);

const ESTADOS_PRIMERA_INSTANCIA_CIVIL = new Set([
  'estado_de_mexico',
  'guerrero',
  'oaxaca',
  'chiapas',
  'tabasco',
  'veracruz',
]);

/**
 * Estados que usan "Fiscalia General del Estado" en lugar del nombre generico
 * "Agente del Ministerio Publico". En la practica todos los estados tienen
 * fiscalia, pero algunos escritos se dirigen al agente del MP directamente.
 */
const ESTADOS_CON_FISCALIA_ESPECIALIZADA = new Set([
  'ciudad_de_mexico',
  'jalisco',
  'nuevo_leon',
  'estado_de_mexico',
  'puebla',
  'guanajuato',
]);

// ─── Mapeo de materia del amparo segun tipo de escrito ───────

const MATERIA_AMPARO_POR_TIPO: Record<string, string> = {
  amparo_indirecto_penal: 'Penal',
  amparo_indirecto_familiar: 'Civil',
  amparo_indirecto_civil: 'Civil',
  amparo_indirecto_administrativo: 'Administrativa',
  amparo_indirecto_laboral: 'Laboral',
};

// ─── Campos requeridos por tipo de escrito ───────────────────

const CAMPOS_REQUERIDOS: Record<string, string[]> = {
  demanda_alimentos: [
    'nombre_promovente',
    'nombre_demandado',
    'relacion',
    'hijos',
    'domicilio_promovente',
    'domicilio_demandado',
    'estado',
    'necesidades',
    'hechos',
  ],
  denuncia_mp: [
    'nombre_denunciante',
    'nombre_imputado',
    'tipo_delito',
    'fecha_hechos',
    'lugar_hechos',
    'narracion_hechos',
  ],
  divorcio_voluntario: [
    'nombre_conyuge_1',
    'nombre_conyuge_2',
    'fecha_matrimonio',
    'regimen_matrimonial',
    'hijos',
    'acuerdos_bienes',
    'acuerdos_hijos',
  ],
  querella: [
    'nombre_querellante',
    'nombre_imputado',
    'tipo_delito',
    'fecha_hechos',
    'lugar_hechos',
    'narracion_hechos',
  ],
  contestacion_demanda: [
    'nombre_demandado',
    'nombre_actor',
    'numero_expediente',
    'juzgado',
    'hechos_contestados',
    'excepciones',
  ],
  amparo_indirecto_penal: [
    'nombre_quejoso',
    'autoridad_responsable',
    'acto_reclamado',
    'derechos_violados',
    'antecedentes',
    'conceptos_violacion',
  ],
  amparo_indirecto_familiar: [
    'nombre_quejoso',
    'autoridad_responsable',
    'acto_reclamado',
    'derechos_violados',
    'antecedentes',
    'conceptos_violacion',
  ],
};

// ─── Fundamentos legales por tipo de escrito ─────────────────

const FUNDAMENTOS_LEGALES: Record<string, string[]> = {
  demanda_alimentos: [
    'Articulos 301 al 323 del Codigo Civil Federal',
    'Articulo 4o de la Constitucion Politica de los Estados Unidos Mexicanos',
    'Articulo 940 y 941 del Codigo de Procedimientos Civiles Federal',
    'Convencion sobre los Derechos del Nino (articulos 27 y 3)',
  ],
  denuncia_mp: [
    'Articulo 21 de la Constitucion Politica de los Estados Unidos Mexicanos',
    'Articulos 131 y 132 del Codigo Nacional de Procedimientos Penales',
    'Articulo 225 del Codigo Penal Federal',
  ],
  divorcio_voluntario: [
    'Articulo 266 del Codigo Civil Federal',
    'Articulo 272 del Codigo de Procedimientos Civiles Federal',
    'Articulo 4o de la Constitucion Politica de los Estados Unidos Mexicanos',
  ],
  querella: [
    'Articulo 21 de la Constitucion Politica de los Estados Unidos Mexicanos',
    'Articulos 131, 132 y 225 del Codigo Nacional de Procedimientos Penales',
    'Articulo 107 del Codigo Penal Federal',
  ],
  contestacion_demanda: [
    'Articulo 260 del Codigo de Procedimientos Civiles Federal',
    'Articulos 35 y 36 del Codigo de Procedimientos Civiles',
  ],
  amparo_indirecto_penal: [
    'Articulos 103 y 107 de la Constitucion Politica de los Estados Unidos Mexicanos',
    'Articulos 1, 107 y 108 de la Ley de Amparo',
    'Articulo 37 de la Ley Organica del Poder Judicial de la Federacion',
  ],
  amparo_indirecto_familiar: [
    'Articulos 103 y 107 de la Constitucion Politica de los Estados Unidos Mexicanos',
    'Articulos 1, 107 y 108 de la Ley de Amparo',
    'Articulo 37 de la Ley Organica del Poder Judicial de la Federacion',
    'Articulo 4o de la Constitucion (interes superior del menor)',
  ],
};

// ─── Funciones exportadas ────────────────────────────────────

/**
 * Devuelve el nombre de la autoridad competente segun la materia
 * y el estado de la Republica.
 */
export function getAutoridadCompetente(materia: string, estado: string): string {
  const estadoInfo = getEstadoById(estado);
  const nombreEstado = estadoInfo?.nombre ?? estado;

  switch (materia) {
    case 'familiar': {
      if (ESTADOS_PRIMERA_INSTANCIA_FAMILIAR.has(estado)) {
        return `Juzgado de Primera Instancia en Materia Familiar del Estado de ${nombreEstado}`;
      }
      if (estado === 'ciudad_de_mexico') {
        return 'Juzgado de lo Familiar de la Ciudad de Mexico';
      }
      return `Juzgado Familiar del Estado de ${nombreEstado}`;
    }

    case 'penal': {
      if (ESTADOS_CON_FISCALIA_ESPECIALIZADA.has(estado)) {
        if (estado === 'ciudad_de_mexico') {
          return 'Fiscalia General de Justicia de la Ciudad de Mexico';
        }
        return `Fiscalia General del Estado de ${nombreEstado}`;
      }
      return `Agente del Ministerio Publico del Estado de ${nombreEstado}`;
    }

    case 'civil': {
      if (ESTADOS_PRIMERA_INSTANCIA_CIVIL.has(estado)) {
        return `Juzgado de Primera Instancia en Materia Civil del Estado de ${nombreEstado}`;
      }
      if (estado === 'ciudad_de_mexico') {
        return 'Juzgado de lo Civil de la Ciudad de Mexico';
      }
      return `Juzgado Civil del Estado de ${nombreEstado}`;
    }

    case 'amparo': {
      // Para amparo, la materia del juzgado de distrito depende del tipo de caso
      return `Juzgado de Distrito en el Estado de ${nombreEstado}`;
    }

    default:
      return `Autoridad Judicial del Estado de ${nombreEstado}`;
  }
}

/**
 * Devuelve la autoridad de amparo especifica segun el tipo de escrito y estado.
 */
export function getAutoridadAmparo(tipoEscrito: string, estado: string): string {
  const estadoInfo = getEstadoById(estado);
  const nombreEstado = estadoInfo?.nombre ?? estado;
  const materiaAmparo = MATERIA_AMPARO_POR_TIPO[tipoEscrito] ?? 'Mixta';

  return `Juzgado de Distrito en Materia ${materiaAmparo} en el Estado de ${nombreEstado}`;
}

/**
 * Valida que todos los campos requeridos para un tipo de escrito esten presentes.
 * Devuelve un objeto con el resultado de la validacion y los campos faltantes.
 */
export function validarRequisitos(
  tipo: string,
  datos: Record<string, any>
): { valido: boolean; faltantes: string[] } {
  const requeridos = CAMPOS_REQUERIDOS[tipo];

  if (!requeridos) {
    return { valido: false, faltantes: [`Tipo de escrito desconocido: ${tipo}`] };
  }

  const faltantes: string[] = [];

  for (const campo of requeridos) {
    const valor = datos[campo];
    if (valor === undefined || valor === null || valor === '') {
      faltantes.push(campo);
    }
  }

  return {
    valido: faltantes.length === 0,
    faltantes,
  };
}

/**
 * Construye el prompt completo para enviar al modelo de IA.
 * Selecciona la plantilla correcta segun el tipo de escrito e inyecta los datos.
 */
export function construirPrompt(datos: DatosDocumento): string {
  const { tipoEscrito, estadoRepublica, datosFormulario } = datos;

  const estadoInfo = getEstadoById(estadoRepublica);
  const nombreEstado = estadoInfo?.nombre ?? estadoRepublica;

  // Determinar materia a partir del tipo de escrito
  const materia = obtenerMateria(tipoEscrito);
  const autoridad = materia === 'amparo'
    ? getAutoridadAmparo(tipoEscrito, estadoRepublica)
    : getAutoridadCompetente(materia, estadoRepublica);
  const fundamentos = FUNDAMENTOS_LEGALES[tipoEscrito] ?? [];

  // Serializar datos del formulario para el prompt
  const datosSerializados = Object.entries(datosFormulario)
    .map(([clave, valor]) => `- ${formatearNombreCampo(clave)}: ${valor}`)
    .join('\n');

  const promptBase = `Eres un abogado mexicano experto en derecho ${materia} con mas de 20 anos de experiencia litigando en tribunales mexicanos. Tu tarea es redactar un escrito juridico formal, completo y listo para presentar ante la autoridad competente.

INSTRUCCIONES ESTRICTAS:
1. Redacta el documento completo en formato de escrito juridico mexicano formal.
2. Incluye TODOS los apartados necesarios: rubro, proemio, hechos, derecho, puntos petitorios.
3. Usa lenguaje juridico mexicano formal pero claro.
4. Fundamenta cada argumento con articulos de ley vigentes y aplicables en ${nombreEstado}.
5. El documento debe estar listo para imprimir y presentar — no dejes campos en blanco ni indicaciones para llenar despues.
6. Utiliza la legislacion local del estado de ${nombreEstado} cuando sea aplicable, y la legislacion federal como supletoria.
7. Incluye protestas de ley y formulas protocolarias mexicanas.
8. NO incluyas notas, comentarios o explicaciones fuera del escrito. Solo genera el documento.

AUTORIDAD COMPETENTE: ${autoridad}
ESTADO: ${nombreEstado}
TIPO DE ESCRITO: ${tipoEscrito}

FUNDAMENTOS LEGALES APLICABLES:
${fundamentos.map((f) => `- ${f}`).join('\n')}

DATOS PROPORCIONADOS POR EL USUARIO:
${datosSerializados}`;

  // Agregar instrucciones especificas segun el tipo de escrito
  const instruccionesEspecificas = getInstruccionesEspecificas(tipoEscrito);

  return `${promptBase}

${instruccionesEspecificas}

Genera el escrito juridico completo ahora:`;
}

/**
 * Procesa la respuesta cruda del modelo de IA y la estructura
 * como un DocumentoGenerado.
 */
export function procesarRespuestaIA(respuesta: string): DocumentoGenerado {
  // Limpiar la respuesta: eliminar posibles bloques de markdown
  let textoLimpio = respuesta.trim();
  textoLimpio = textoLimpio.replace(/^```[\s\S]*?\n/, '');
  textoLimpio = textoLimpio.replace(/\n```\s*$/, '');
  textoLimpio = textoLimpio.trim();

  // Extraer la autoridad del encabezado del documento
  const autoridad = extraerAutoridad(textoLimpio);

  // Extraer la materia del contexto del documento
  const materia = extraerMateria(textoLimpio);

  // Extraer fundamentos legales mencionados
  const fundamentoLegal = extraerFundamentosLegales(textoLimpio);

  return {
    textoCompleto: textoLimpio,
    autoridad,
    materia,
    fundamentoLegal,
  };
}

/**
 * Orquesta el pipeline completo de generacion de documentos.
 * Recibe los datos del formulario y la respuesta cruda de la IA,
 * y devuelve el documento procesado y estructurado.
 */
export function generarDocumentoCompleto(
  datos: DatosDocumento,
  respuestaIA: string
): DocumentoGenerado {
  // Validar requisitos antes de procesar
  const validacion = validarRequisitos(datos.tipoEscrito, datos.datosFormulario);
  if (!validacion.valido) {
    throw new Error(
      `Datos incompletos para generar el documento. Campos faltantes: ${validacion.faltantes.join(', ')}`
    );
  }

  // Procesar la respuesta de la IA
  const documentoProcesado = procesarRespuestaIA(respuestaIA);

  // Enriquecer con metadatos del tipo de escrito
  const materia = obtenerMateria(datos.tipoEscrito);
  const autoridad = materia === 'amparo'
    ? getAutoridadAmparo(datos.tipoEscrito, datos.estadoRepublica)
    : getAutoridadCompetente(materia, datos.estadoRepublica);

  // Combinar fundamentos del catalogo con los extraidos de la respuesta
  const fundamentosCatalogo = FUNDAMENTOS_LEGALES[datos.tipoEscrito] ?? [];
  const fundamentosCombinados = [
    ...new Set([...fundamentosCatalogo, ...documentoProcesado.fundamentoLegal]),
  ];

  return {
    textoCompleto: documentoProcesado.textoCompleto,
    autoridad: documentoProcesado.autoridad || autoridad,
    materia,
    fundamentoLegal: fundamentosCombinados,
  };
}

// ─── Funciones internas de apoyo ─────────────────────────────

function obtenerMateria(tipoEscrito: string): string {
  const materias: Record<string, string> = {
    demanda_alimentos: 'familiar',
    divorcio_voluntario: 'familiar',
    guardia_custodia: 'familiar',
    pension_adulto_mayor: 'familiar',
    denuncia_mp: 'penal',
    querella: 'penal',
    contestacion_demanda: 'civil',
    amparo_indirecto_penal: 'amparo',
    amparo_indirecto_familiar: 'amparo',
    recurso_revision_amparo: 'amparo',
  };

  return materias[tipoEscrito] ?? 'civil';
}

function formatearNombreCampo(campo: string): string {
  return campo
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getInstruccionesEspecificas(tipoEscrito: string): string {
  switch (tipoEscrito) {
    case 'demanda_alimentos':
      return `INSTRUCCIONES ADICIONALES PARA DEMANDA DE ALIMENTOS:
- Calcula la pension proporcional a las necesidades del acreedor alimentario y las posibilidades del deudor alimentario.
- Solicita como medida provisional el aseguramiento de alimentos.
- Incluye la solicitud de descuento via nomina si el demandado es asalariado.
- Menciona el interes superior del menor si hay hijos involucrados.
- Solicita que se aperciba al demandado del delito de incumplimiento de obligaciones alimentarias.`;

    case 'denuncia_mp':
      return `INSTRUCCIONES ADICIONALES PARA DENUNCIA ANTE EL MINISTERIO PUBLICO:
- Narra los hechos en orden cronologico y con detalle suficiente.
- Identifica claramente el tipo penal que se actualiza.
- Solicita las diligencias de investigacion pertinentes.
- Menciona las pruebas disponibles o que se ofrecen.
- Solicita medidas de proteccion si hay riesgo para la victima.`;

    case 'divorcio_voluntario':
      return `INSTRUCCIONES ADICIONALES PARA DIVORCIO VOLUNTARIO:
- Incluye el convenio de divorcio completo con todos los acuerdos.
- Detalla la situacion de los hijos menores (guarda, custodia, visitas, alimentos).
- Especifica la liquidacion de la sociedad conyugal o separacion de bienes.
- Incluye acuerdos sobre el domicilio conyugal.
- Menciona la compensacion a que tenga derecho el conyuge que se dedico al hogar.`;

    case 'querella':
      return `INSTRUCCIONES ADICIONALES PARA QUERELLA:
- Especifica que se trata de un delito perseguible por querella.
- Manifiesta expresamente la voluntad de que se investigue y sancione.
- Narra los hechos constitutivos del delito con precision.
- Senala los datos de prueba disponibles.
- Solicita las medidas cautelares que correspondan.`;

    case 'contestacion_demanda':
      return `INSTRUCCIONES ADICIONALES PARA CONTESTACION DE DEMANDA:
- Contesta cada hecho de la demanda punto por punto (afirmando, negando o declarando ignorancia).
- Opone las excepciones y defensas que correspondan.
- Ofrece las pruebas pertinentes para cada argumento.
- Incluye reconvencion si los datos del usuario lo sugieren.
- Manifiesta lo que corresponda respecto a documentos base de la accion.`;

    case 'amparo_indirecto_penal':
    case 'amparo_indirecto_familiar':
      return `INSTRUCCIONES ADICIONALES PARA DEMANDA DE AMPARO INDIRECTO:
- Identifica con precision el acto reclamado y la autoridad responsable.
- Desarrolla los conceptos de violacion de manera clara y fundamentada.
- Solicita la suspension del acto reclamado (provisional e inmediato si procede, y definitiva).
- Incluye los antecedentes del caso de forma cronologica.
- Senala los derechos humanos y garantias constitucionales violados.
- Menciona jurisprudencia y tesis aplicables si es pertinente.`;

    default:
      return `Genera un escrito juridico completo, formal y profesional que cumpla con todos los requisitos procesales de la legislacion mexicana vigente.`;
  }
}

function extraerAutoridad(texto: string): string {
  // Buscar patrones comunes de encabezamiento de autoridad
  const patrones = [
    /(?:C\.|CIUDADANO|H\.)\s*(JUEZ[^\n.;]*)/i,
    /(?:C\.|CIUDADANO)\s*(AGENTE DEL MINISTERIO[^\n.;]*)/i,
    /(?:C\.|CIUDADANO)\s*(FISCAL[^\n.;]*)/i,
    /(?:C\.|CIUDADANO)\s*(MAGISTRAD[OA][^\n.;]*)/i,
    /(?:JUZGADO[^\n.;]*)/i,
    /(?:FISCAL[IÍ]A[^\n.;]*)/i,
  ];

  for (const patron of patrones) {
    const match = texto.match(patron);
    if (match) {
      return match[1]?.trim() ?? match[0].trim();
    }
  }

  return '';
}

function extraerMateria(texto: string): string {
  const textoLower = texto.toLowerCase();

  if (textoLower.includes('amparo') && textoLower.includes('juzgado de distrito')) {
    return 'amparo';
  }
  if (textoLower.includes('ministerio p') || textoLower.includes('fiscal')) {
    return 'penal';
  }
  if (textoLower.includes('alimentos') || textoLower.includes('familiar') || textoLower.includes('divorcio')) {
    return 'familiar';
  }
  if (textoLower.includes('civil')) {
    return 'civil';
  }

  return '';
}

function extraerFundamentosLegales(texto: string): string[] {
  const fundamentos: string[] = [];

  // Buscar menciones de articulos de ley
  const patronArticulos = /[Aa]rt[ií]culos?\s+\d+[\w\s,y]*(?:del|de la?)\s+[^.;\n]+/g;
  const matches = texto.matchAll(patronArticulos);

  for (const match of matches) {
    const fundamento = match[0].trim();
    if (fundamento.length > 10 && fundamento.length < 200) {
      fundamentos.push(fundamento);
    }
  }

  // Deduplicar
  return [...new Set(fundamentos)];
}
