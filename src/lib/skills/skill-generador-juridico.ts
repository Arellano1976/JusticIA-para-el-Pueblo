// Skill principal: Generador de documentos juridicos mexicanos
// Orquesta la generacion de escritos legales usando IA

import { getEstadoById, getLegislacionEstatal } from '@/config/estados-mexico';

// ─── Interfaces ──────────────────────────────────────────────

export interface DatosDocumento {
  tipoEscrito: string;
  estadoRepublica: string;
  datosFormulario: Record<string, any>;
  /** Plan del usuario: gratuito | documentos | abogado */
  planUsuario?: string;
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
  amparo_indirecto_penal: 'Administrativa', // IMSS = materia administrativa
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
    'autoridades_responsables',
    'antecedentes',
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

/**
 * Devuelve los fundamentos legales por tipo de escrito.
 * Usa la legislacion ESTATAL cuando aplica (Codigo Civil y de Procedimientos
 * Civiles del estado), y legislacion FEDERAL solo cuando es de aplicacion
 * nacional (CNPP, Ley de Amparo, Constitucion).
 */
function getFundamentosLegales(tipo: string, estado: string): string[] {
  const estadoInfo = getEstadoById(estado);
  const nombreEstado = estadoInfo?.nombre ?? estado;
  const legislacion = getLegislacionEstatal(estado);

  const fundamentosMap: Record<string, string[]> = {
    demanda_alimentos: [
      `Articulos relativos a alimentos del ${legislacion.leySustantiva} (obligacion alimentaria, proporcionalidad, personas obligadas, aseguramiento)`,
      `${legislacion.leyAdjetiva} — disposiciones relativas a la VIA SUMARIA para juicio de alimentos (competencia, requisitos de la demanda, pension provisional)`,
      'Articulo 4o de la Constitucion Politica de los Estados Unidos Mexicanos (proteccion a la familia e interes superior de la ninez)',
      'Convencion sobre los Derechos del Nino (articulos 3 y 27)',
      'Ley General de los Derechos de Ninas, Ninos y Adolescentes',
      'Protocolo de actuacion para quienes imparten justicia en casos que involucren alimentos de infancias',
    ],
    denuncia_mp: [
      'Articulo 21 de la Constitucion Politica de los Estados Unidos Mexicanos',
      'Articulos 131 y 132 del Codigo Nacional de Procedimientos Penales',
      `Codigo Penal del Estado de ${nombreEstado} (tipo penal aplicable)`,
    ],
    divorcio_voluntario: [
      `Articulos relativos al divorcio voluntario del Codigo Civil del Estado de ${nombreEstado}`,
      `Codigo de Procedimientos Civiles del Estado de ${nombreEstado}`,
      'Articulo 4o de la Constitucion Politica de los Estados Unidos Mexicanos',
    ],
    querella: [
      'Articulo 21 de la Constitucion Politica de los Estados Unidos Mexicanos',
      'Articulos 131, 132 y 225 del Codigo Nacional de Procedimientos Penales',
      `Codigo Penal del Estado de ${nombreEstado} (tipo penal que corresponda)`,
    ],
    contestacion_demanda: [
      `Codigo de Procedimientos Civiles del Estado de ${nombreEstado} (articulos relativos a contestacion de demanda)`,
      `Codigo Civil del Estado de ${nombreEstado}`,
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
      'Articulo 4o de la Constitucion (interes superior de la infancia)',
    ],
    amparo_indirecto_laboral: [
      'Articulos 103 y 107 de la Constitucion Politica de los Estados Unidos Mexicanos',
      'Articulos 1, 107 y 108 de la Ley de Amparo',
      'Ley Federal del Trabajo',
    ],
    guardia_custodia: [
      'Articulo 4o de la Constitucion (interes superior de la infancia)',
      `Codigo Familiar o Civil del Estado de ${nombreEstado}`,
      'Convencion sobre los Derechos del Nino',
    ],
    pension_adulto_mayor: [
      `Codigo Familiar o Civil del Estado de ${nombreEstado}`,
      'Ley de los Derechos de las Personas Adultas Mayores',
      'Articulo 4o de la Constitucion Politica de los Estados Unidos Mexicanos',
    ],
    recurso_apelacion: [
      `Codigo de Procedimientos Civiles del Estado de ${nombreEstado}`,
      `Codigo Civil del Estado de ${nombreEstado}`,
    ],
    recurso_revision_amparo: [
      'Articulos 81, 82, 83, 84, 86 y 88 de la Ley de Amparo',
      'Articulos 103 y 107 de la Constitucion Politica de los Estados Unidos Mexicanos',
      'Ley Organica del Poder Judicial de la Federacion',
    ],
    queja: [
      'Articulos 97, 98, 99, 100 y 101 de la Ley de Amparo',
      'Articulos 103 y 107 de la Constitucion Politica de los Estados Unidos Mexicanos',
    ],
  };

  return fundamentosMap[tipo] || [
    'Constitucion Politica de los Estados Unidos Mexicanos',
    `Legislacion aplicable del Estado de ${nombreEstado}`,
  ];
}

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
  const fundamentos = getFundamentosLegales(tipoEscrito, estadoRepublica);

  // Serializar datos del formulario para el prompt
  const datosSerializados = Object.entries(datosFormulario)
    .map(([clave, valor]) => `- ${formatearNombreCampo(clave)}: ${valor}`)
    .join('\n');

  // Determinar si la contestación ya tiene juzgado del acuerdo de radicación
  const juzgadoDelAcuerdo = tipoEscrito === 'contestacion_demanda'
    && datosFormulario.juzgado
    && datosFormulario.juzgado !== 'No especificado'
    ? datosFormulario.juzgado
    : '';

  const promptBase = `Eres un abogado mexicano experto en derecho ${materia} con mas de 20 anos de experiencia litigando en tribunales mexicanos. Tu tarea es redactar un escrito juridico formal, completo y listo para presentar ante la autoridad competente.

TIENES ACCESO A BUSQUEDA WEB. Antes de redactar el escrito, DEBES realizar las siguientes busquedas para verificar informacion critica:

PASO 0 — VERIFICACION DE AUTORIDAD COMPETENTE:
${juzgadoDelAcuerdo
    ? `El usuario ya proporciono el juzgado desde el acuerdo de radicacion: "${juzgadoDelAcuerdo}". Usa este nombre EXACTO. NO necesitas buscarlo.`
    : `Busca cual es la autoridad competente para este tipo de asunto en ${nombreEstado}. Busca el nombre oficial completo del juzgado, tribunal, fiscalia o ministerio publico que corresponda. Ejemplo de busqueda: "juzgado familiar ${nombreEstado}" o "fiscalia general ${nombreEstado}".`}

PASO 1 — VERIFICACION DE LEGISLACION ESTATAL (OBLIGATORIO — BUSCA CADA ARTICULO):
Busca la legislacion vigente del estado de ${nombreEstado} que aplique a este caso. Debes realizar MULTIPLES busquedas web hasta encontrar los numeros de articulo exactos:
- Busca los articulos EXACTOS del ${materia === 'penal' ? 'Codigo Penal del Estado de ' + nombreEstado : materia === 'familiar' ? 'Codigo Civil o Familiar del Estado de ' + nombreEstado : 'Codigo Civil del Estado de ' + nombreEstado} que regulen el tema especifico del escrito. Busca cada tema por separado si es necesario (ej: "articulo alimentos Codigo Civil ${nombreEstado}", "articulo proporcionalidad alimentos ${nombreEstado}", "articulo aseguramiento alimentos ${nombreEstado}").
- Busca los articulos del codigo procesal (${materia === 'penal' ? 'CNPP' : 'CPC del Estado de ' + nombreEstado}) relativos al procedimiento. Busca especificamente: via sumaria, competencia, requisitos de demanda, pension provisional, autorizados en juicio, pruebas.
- Si el escrito involucra amparo, busca jurisprudencia y tesis relevantes en el Semanario Judicial de la Federacion.
- REGLA CRITICA ANTI-PLACEHOLDERS: NUNCA uses corchetes como "[articulo del CPC relativo a...]" en el documento final. Eso NO es un escrito valido para presentar ante un juzgado. Si tras varias busquedas no encuentras el numero exacto de un articulo, OMITE esa cita en particular y fundamenta con los articulos que SI encontraste. Un escrito sin un articulo es mejor que un escrito con placeholders entre corchetes.

PASO 2 — REDACCION DEL ESCRITO:
Una vez que hayas verificado la autoridad competente y la legislacion aplicable, procede a redactar el escrito completo. RECUERDA: el documento final NO debe contener ningun texto entre corchetes [ ]. Todo debe estar completo y listo para imprimir y presentar ante el juzgado.

INSTRUCCIONES ESTRICTAS DE FORMATO:

EPIGRAFE (esquina superior derecha del escrito):
- El documento DEBE comenzar con el epigrafe alineado a la DERECHA. Para indicar alineacion derecha, comienza cada linea del epigrafe con la palabra clave "Expediente:", "Carpeta de Investigacion:", "Denunciante:", "Querellante:", "Actor:", "Quejoso:" o "Asunto.-" segun corresponda. El sistema detectara automaticamente estas lineas y las alineara a la derecha. NO uses espacios multiples, tabuladores ni &nbsp; para intentar alinear el texto.
- Primera linea: "Carpeta de Investigacion: ___" (para denuncias/querellas) o "Expediente: ___" (para demandas)
- Segunda linea: "Denunciante:" o "Querellante:" o "Actor:" segun corresponda, seguido del nombre
- Tercera linea: "Asunto.- " seguido del tipo de escrito en formato normal (ej: "Denuncia de hechos por el delito de Robo")

CUERPO DEL DOCUMENTO:
1. Despues del epigrafe, va la autoridad a quien se dirige y luego el proemio (presentacion del promovente con fundamentos legales) todo junto, sin separaciones.
2. NO pongas un titulo grande centrado al inicio (como "DENUNCIA PENAL POR ROBO").
3. NO uses etiquetas como "RUBRO:", "PROEMIO:", "CAPITULO PRIMERO:", "CAPITULO SEGUNDO:", etc.
4. Los titulos de seccion deben ir en MAYUSCULAS, CENTRADOS y con letras ESPACIADAS. Ejemplo: en vez de "HECHOS" escribe "H E C H O S", en vez de "DERECHO" escribe "D E R E C H O", en vez de "PRUEBAS" escribe "P R U E B A S", en vez de "PUNTOS PETITORIOS" escribe "P U N T O S   P E T I T O R I O S".
5. NO separes las secciones con lineas horizontales (---). Usa doble salto de linea solamente.
6. NO incluyas "RAZON DE PRESENTACION" ni pie de recepcion al final.
7. Usa **negritas** solo para los nombres de las partes y frases juridicas clave (NO para los titulos de seccion, esos van en mayusculas espaciadas sin negritas).
8. Usa lenguaje juridico mexicano formal pero claro.
9. Fundamenta cada argumento con articulos de ley vigentes y aplicables en ${nombreEstado}. Usa la legislacion LOCAL del estado, NO el Codigo Civil Federal ni el Codigo Penal Federal (excepto cuando sea legislacion federal de aplicacion nacional como la Constitucion o el CNPP).
10. El documento debe estar listo para imprimir y presentar — no dejes campos en blanco ni indicaciones para llenar despues.
11. Incluye protestas de ley y formulas protocolarias mexicanas al final.
12. NO incluyas notas, comentarios o explicaciones fuera del escrito. Solo genera el documento.
13. Termina con lugar, fecha y espacio para firma.
14. TERMINOLOGIA OBLIGATORIA: Usa "infancias" en lugar de "menores de edad" o "menores". El termino correcto y actualizado es "infancias".
15. FUNDAMENTACION: Cada articulo que cites DEBE corresponder EXACTAMENTE al tipo de escrito que se genera. NO cites articulos genericos ni de temas distintos al caso. BUSCA con web_search el numero exacto de cada articulo estatal que necesites citar. NUNCA inventes un numero de articulo. NUNCA uses placeholders entre corchetes como "[articulo del CPC relativo a...]" — si no encontraste el articulo, omite esa cita y usa los que si verificaste.
16. JURISPRUDENCIA Y TESIS — NOTAS AL PIE OBLIGATORIAS:
    Cuando cites una tesis aislada, jurisprudencia o criterio judicial, DEBES incluir una NOTA AL PIE DE PAGINA (marcada con numero superindice en el texto y la referencia al final de la pagina o seccion) con TODOS los siguientes datos:
    a) NUMERO DE REGISTRO DIGITAL (obligatorio — es un numero de 5 a 7 digitos que identifica la tesis en el sistema del SJF, ej: "Registro digital: 2012345")
    b) Tipo de criterio: Jurisprudencia o Tesis Aislada
    c) Numero de tesis (ej: "1a./J. 41/2016 (10a.)")
    d) Instancia que la emitio (ej: Primera Sala de la SCJN)
    e) Epoca y fuente (ej: Decima Epoca, Gaceta del Semanario Judicial de la Federacion)
    f) Rubro o titulo de la tesis entre comillas
    g) Pagina si esta disponible
    Formato de ejemplo de nota al pie:
    "Tesis: 1a./J. 41/2016 (10a.), Primera Sala de la Suprema Corte de Justicia de la Nacion, Decima Epoca, Gaceta del Semanario Judicial de la Federacion, Libro 34, Septiembre de 2016, Tomo I, pagina 264. Registro digital: 2012588. Rubro: ALIMENTOS. EL ESTADO DE NECESIDAD DEL ACREEDOR DE LOS MISMOS CONSTITUYE EL ORIGEN Y FUNDAMENTO DE LA OBLIGACION DE OTORGARLOS."
    NUNCA cites una jurisprudencia o tesis sin su numero de registro digital. BUSCA el registro digital en web_search antes de citar cualquier tesis. Si tras buscar no lo encuentras, NO cites esa tesis — usa otra que si tenga registro verificado.
17. FORMATO DEL ESCRITO FINAL:
    El escrito generado DEBE contener UNICAMENTE el documento juridico formal. NO incluyas explicaciones previas, notas sobre las busquedas realizadas, comentarios sobre la legislacion encontrada, ni ningun texto que no sea parte del escrito juridico en si. El documento debe comenzar directamente con el epigrafe (Expediente:, Carpeta de Investigacion:, etc.) o con el encabezado de la autoridad.

AUTORIDAD COMPETENTE: ${autoridad}
ESTADO: ${nombreEstado}
TIPO DE ESCRITO: ${tipoEscrito}

FUNDAMENTOS LEGALES APLICABLES (usa legislacion ESTATAL de ${nombreEstado}):
${fundamentos.map((f) => `- ${f}`).join('\n')}

DATOS PROPORCIONADOS POR EL USUARIO:
${datosSerializados}`;

  // Agregar instrucciones especificas segun el tipo de escrito
  const instruccionesEspecificas = getInstruccionesEspecificas(tipoEscrito, datos);

  return `${promptBase}

${instruccionesEspecificas}

Genera el escrito juridico completo ahora:`;
}

// ─── Prompt optimizado para modo Drive ───────────────────────────────────────
// Se usa cuando Google Drive proveyó la legislación. Las instrucciones de
// búsqueda web quedan reducidas a SOLO 2 usos:
//   1. Nombre oficial del juzgado / fiscalía / autoridad.
//   2. Jurisprudencia reciente (opcional, si el escrito lo requiere).
// NO se piden búsquedas de artículos — esos ya están en el contexto de Drive.

function construirPromptModoDrive(
  datos: DatosDocumento,
  nombreEstado: string,
  autoridad: string,
  materia: string,
  fundamentos: string[]
): string {
  const { tipoEscrito, estadoRepublica, datosFormulario } = datos;

  const datosSerializados = Object.entries(datosFormulario)
    .map(([clave, valor]) => `- ${formatearNombreCampo(clave)}: ${valor}`)
    .join('\n');

  const juzgadoDelAcuerdo =
    tipoEscrito === 'contestacion_demanda' &&
    datosFormulario.juzgado &&
    datosFormulario.juzgado !== 'No especificado'
      ? datosFormulario.juzgado
      : '';

  const instruccionesEspecificas = getInstruccionesEspecificas(tipoEscrito, datos);

  return `Eres un abogado mexicano experto en derecho ${materia} con mas de 20 anos de experiencia litigando en tribunales mexicanos. Tu tarea es redactar un escrito juridico formal, completo y listo para presentar ante la autoridad competente.

LA LEGISLACION APLICABLE YA FUE CARGADA DESDE GOOGLE DRIVE y aparece en el bloque "LEGISLACION VERIFICADA DESDE GOOGLE DRIVE" de estas instrucciones. Debes usarla como unica fuente de articulos para fundar el documento.

TIENES ACCESO A BUSQUEDA WEB con un maximo de DOS (2) busquedas. Usaras exactamente:

BUSQUEDA 1 — AUTORIDAD COMPETENTE (OBLIGATORIA):
${juzgadoDelAcuerdo
  ? `El usuario ya proporciono el juzgado desde el acuerdo de radicacion: "${juzgadoDelAcuerdo}". Usa este nombre EXACTO. NO necesitas buscarlo. Conserva tu unica busqueda disponible para el paso 2.`
  : `Busca el nombre oficial completo y actualizado del juzgado, tribunal, fiscalia o ministerio publico competente en ${nombreEstado}. Ejemplo: "juzgado familiar ${nombreEstado} nombre oficial 2025" o "fiscalia general ${nombreEstado}". Usa EXACTAMENTE el nombre que encuentres.`}

BUSQUEDA 2 — JURISPRUDENCIA RECIENTE (SOLO SI ES NECESARIA):
Si el tipo de escrito requiere citar criterios de la SCJN o Tribunales Colegiados, puedes usar tu segunda busqueda para localizar una tesis o jurisprudencia relevante en el Semanario Judicial de la Federacion (sjf2.scjn.gob.mx). Si el escrito no requiere jurisprudencia (p. ej. denuncia simple), NO uses esta busqueda.

REGLA CRITICA — ARTICULOS DE LEY:
- USA UNICAMENTE los articulos que aparezcan en el bloque de legislacion de Drive.
- NO busques articulos en la web. La legislacion de Drive es tu unica fuente.
- Si necesitas un articulo que no esta en el bloque de Drive, OMITE esa cita — es mejor un escrito sin una cita que un escrito con placeholders entre corchetes.
- NUNCA uses corchetes como "[articulo del CPC relativo a...]" en el documento final.

INSTRUCCIONES ESTRICTAS DE FORMATO:

EPIGRAFE (esquina superior derecha del escrito):
- El documento DEBE comenzar con el epigrafe alineado a la DERECHA. Para indicar alineacion derecha, comienza cada linea del epigrafe con la palabra clave "Expediente:", "Carpeta de Investigacion:", "Denunciante:", "Querellante:", "Actor:", "Quejoso:" o "Asunto.-" segun corresponda. El sistema detectara automaticamente estas lineas y las alineara a la derecha. NO uses espacios multiples, tabuladores ni &nbsp; para intentar alinear el texto.
- Primera linea: "Carpeta de Investigacion: ___" (para denuncias/querellas) o "Expediente: ___" (para demandas)
- Segunda linea: "Denunciante:" o "Querellante:" o "Actor:" segun corresponda, seguido del nombre
- Tercera linea: "Asunto.- " seguido del tipo de escrito en formato normal (ej: "Denuncia de hechos por el delito de Robo")

CUERPO DEL DOCUMENTO:
1. Despues del epigrafe, va la autoridad a quien se dirige y luego el proemio (presentacion del promovente con fundamentos legales) todo junto, sin separaciones.
2. NO pongas un titulo grande centrado al inicio (como "DENUNCIA PENAL POR ROBO").
3. NO uses etiquetas como "RUBRO:", "PROEMIO:", "CAPITULO PRIMERO:", "CAPITULO SEGUNDO:", etc.
4. Los titulos de seccion deben ir en MAYUSCULAS, CENTRADOS y con letras ESPACIADAS. Ejemplo: "H E C H O S", "D E R E C H O", "P R U E B A S", "P U N T O S   P E T I T O R I O S".
5. NO separes las secciones con lineas horizontales (---). Usa doble salto de linea solamente.
6. NO incluyas "RAZON DE PRESENTACION" ni pie de recepcion al final.
7. Usa **negritas** solo para los nombres de las partes y frases juridicas clave (NO para los titulos de seccion).
8. Usa lenguaje juridico mexicano formal pero claro.
9. Fundamenta cada argumento con articulos de ley que APAREZCAN en el bloque de legislacion de Drive. Usa la legislacion LOCAL del estado, NO el Codigo Civil Federal ni el Codigo Penal Federal (excepto Constitucion o CNPP).
10. El documento debe estar listo para imprimir y presentar — no dejes campos en blanco ni indicaciones para llenar despues.
11. Incluye protestas de ley y formulas protocolarias mexicanas al final.
12. NO incluyas notas, comentarios o explicaciones fuera del escrito. Solo genera el documento.
13. Termina con lugar, fecha y espacio para firma.
14. TERMINOLOGIA OBLIGATORIA: Usa "infancias" en lugar de "menores de edad" o "menores".
15. JURISPRUDENCIA Y TESIS — NOTAS AL PIE OBLIGATORIAS:
    Cuando cites una tesis aislada, jurisprudencia o criterio judicial, DEBES incluir una NOTA AL PIE DE PAGINA con TODOS los siguientes datos:
    a) NUMERO DE REGISTRO DIGITAL (obligatorio — numero de 5 a 7 digitos del SJF)
    b) Tipo de criterio: Jurisprudencia o Tesis Aislada
    c) Numero de tesis (ej: "1a./J. 41/2016 (10a.)")
    d) Instancia que la emitio
    e) Epoca y fuente
    f) Rubro o titulo de la tesis entre comillas
    g) Pagina si esta disponible
    NUNCA cites una jurisprudencia o tesis sin su numero de registro digital.
16. FORMATO DEL ESCRITO FINAL: El escrito generado DEBE contener UNICAMENTE el documento juridico formal. NO incluyas explicaciones previas, notas sobre las busquedas realizadas, ni ningun texto que no sea parte del escrito juridico en si.

AUTORIDAD COMPETENTE: ${autoridad}
ESTADO: ${nombreEstado}
TIPO DE ESCRITO: ${tipoEscrito}

FUNDAMENTOS LEGALES APLICABLES (usa legislacion ESTATAL de ${nombreEstado} del bloque Drive):
${fundamentos.map((f) => `- ${f}`).join('\n')}

DATOS PROPORCIONADOS POR EL USUARIO:
${datosSerializados}

${instruccionesEspecificas}

Genera el escrito juridico completo ahora:`;
}

/**
 * Versión async de construirPrompt que inyecta legislación desde Google Drive.
 *
 * MODO DRIVE (GOOGLE_SERVICE_ACCOUNT_KEY configurada):
 *   — La legislación se carga de Drive y se antepone al system prompt.
 *   — El prompt le indica a la IA usar SOLO los artículos de Drive.
 *   — Web search limitada a 2 usos: autoridad oficial + jurisprudencia opcional.
 *
 * MODO FALLBACK (sin Drive o error de conexión):
 *   — Se usa construirPrompt() original con hasta 5 búsquedas web.
 *
 * @returns { prompt, tieneContextoDrive }
 */
export async function construirPromptConDrive(
  datos: DatosDocumento
): Promise<{ prompt: string; tieneContextoDrive: boolean }> {
  const { tipoEscrito, estadoRepublica, datosFormulario } = datos;

  // ── Caso especial: Amparo Indirecto IMSS usa prompt especializado ──────────
  // Este tipo fue reutilizado para "Atención Médica IMSS" (materia administrativa),
  // NO para amparos penales contra órdenes de aprehensión. Usa su propio prompt.
  if (tipoEscrito === 'amparo_indirecto_penal') {
    const { getPromptAmparoIndirectoPenal } = await import('@/config/prompts/amparo-indirecto-penal');
    const estadoInfoImss = getEstadoById(estadoRepublica);
    const nombreEstadoImss = estadoInfoImss?.nombre ?? estadoRepublica;
    const autoridadImss = `Juzgado de Distrito en Materia Administrativa en el Estado de ${nombreEstadoImss}`;
    const prompt = getPromptAmparoIndirectoPenal(
      datosFormulario,
      estadoRepublica,
      nombreEstadoImss,
      autoridadImss,
      false,
    );
    return { prompt, tieneContextoDrive: false };
  }
  // ─────────────────────────────────────────────────────────────────────────

  // 1. Metadatos comunes (tipoEscrito y estadoRepublica ya están en scope)
  const estadoInfo = getEstadoById(estadoRepublica);
  const nombreEstado = estadoInfo?.nombre ?? estadoRepublica;
  const materia = obtenerMateria(tipoEscrito);
  const autoridad =
    materia === 'amparo'
      ? getAutoridadAmparo(tipoEscrito, estadoRepublica)
      : getAutoridadCompetente(materia, estadoRepublica);
  const fundamentos = getFundamentosLegales(tipoEscrito, estadoRepublica);

  // 2. Intentar obtener legislación de Drive (falla silenciosa)
  let contextoLegal = '';
  let tieneContextoDrive = false;

  try {
    const { obtenerLegislacion } = await import('@/lib/drive/lector-legislacion');
    contextoLegal = await obtenerLegislacion(estadoRepublica, materia);
    tieneContextoDrive = contextoLegal.length > 100;

    if (tieneContextoDrive) {
      console.log(
        `[Drive] ✅ Legislación cargada: ${contextoLegal.length} chars` +
          ` | Estado: ${estadoRepublica} | Materia: ${materia}`
      );
    } else {
      console.warn(
        `[Drive] Sin legislación para "${estadoRepublica}" / "${materia}" — fallback a web_search`
      );
    }
  } catch (e: any) {
    console.warn('[Drive] No disponible, se usará web_search:', e?.message);
  }

  // 3. Construir el prompt adecuado según disponibilidad de Drive
  if (tieneContextoDrive) {
    // Modo Drive: prompt compacto (2 búsquedas web) + legislación como contexto
    const promptDrive = construirPromptModoDrive(
      datos,
      nombreEstado,
      autoridad,
      materia,
      fundamentos
    );
    // El contexto legal va PRIMERO para que el modelo lo lea antes que las instrucciones
    const prompt = `${contextoLegal}\n\n${promptDrive}`;
    return { prompt, tieneContextoDrive: true };
  }

  // Modo fallback: prompt original con 5 búsquedas web
  const prompt = construirPrompt(datos);
  return { prompt, tieneContextoDrive: false };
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

  // ── Eliminar preambulo de busqueda web ────────────────────────
  // Cuando el modelo usa web_search, a veces incluye un texto introductorio
  // tipo "I need to verify..." o "Let me search..." antes del documento real.
  // Detectamos el inicio real del escrito juridico y cortamos todo lo anterior.
  const marcadoresInicio = [
    /^Expediente:/m,
    /^Carpeta de Investigaci[oó]n:/m,
    /^Asunto\.?[\s-]/m,
    /^C\.\s*(JUEZ|AGENTE|FISCAL|MAGISTRAD)/m,
    /^(?:H\.|CIUDADANO)\s*(JUEZ|AGENTE|FISCAL|MAGISTRAD)/m,
    /^(?:AL\s+)?C\.\s*JUEZ/m,
    /^Denunciante:/m,
    /^Querellante:/m,
    /^Actor:/m,
    /^Quejoso:/m,
    // Marcadores específicos para amparo indirecto IMSS
    /^ANTE:\s*(Juzgado|Tribunal)/m,
    /^C\.\s*JUEZ DE DISTRITO/m,
    /^H\.\s*JUEZ DE DISTRITO/m,
    /^JUZGADO DE DISTRITO/m,
  ];

  for (const patron of marcadoresInicio) {
    const match = textoLimpio.match(patron);
    if (match && match.index !== undefined && match.index > 0) {
      // Verificar que hay texto "basura" antes (al menos 50 caracteres de preambulo)
      const preambulo = textoLimpio.substring(0, match.index).trim();
      if (preambulo.length > 50) {
        textoLimpio = textoLimpio.substring(match.index).trim();
      }
      break;
    }
  }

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
  const fundamentosCatalogo = getFundamentosLegales(datos.tipoEscrito, datos.estadoRepublica);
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
    amparo_indirecto_laboral: 'amparo',
    recurso_revision_amparo: 'amparo',
    queja: 'amparo',
    recurso_apelacion: 'civil',
  };

  return materias[tipoEscrito] ?? 'civil';
}

function formatearNombreCampo(campo: string): string {
  return campo
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getInstruccionesEspecificas(tipoEscrito: string, datos?: DatosDocumento): string {
  switch (tipoEscrito) {
    case 'demanda_alimentos': {
      const estadoRep = datos?.estadoRepublica ?? '';
      const legAlimentos = getLegislacionEstatal(estadoRep);
      const abrevAdj = legAlimentos.tieneCodigoFamiliar ? 'CPF' : 'CPC';
      const abrevSust = legAlimentos.tieneCodigoFamiliar ? 'CF' : 'CC';
      const estadoNombre = getEstadoById(estadoRep)?.nombre ?? estadoRep;
      // Nota crítica de artículos si se conoce la numeración vigente del estado
      const notaArts = legAlimentos.articulosAlimentos
        ? `\n⚠️ ALERTA DE ARTÍCULOS — LEER ANTES DE FUNDAMENTAR:\n${legAlimentos.articulosAlimentos}\n`
        : '';
      return `INSTRUCCIONES ADICIONALES PARA DEMANDA DE ALIMENTOS:
${notaArts}
VIA PROCESAL APLICABLE EN ${estadoNombre.toUpperCase()}: ${legAlimentos.viaProcesal.nombreVia}
- ${legAlimentos.viaProcesal.nota}
- En el proemio senala expresamente: "vengo a promover en la ${legAlimentos.viaProcesal.nombreVia.toUpperCase()}, demanda de alimentos..."
- Usa EXACTAMENTE la denominacion "${legAlimentos.viaProcesal.nombreVia}" que corresponde a ${estadoNombre}.
- Los articulos del ${abrevAdj} que establecen esta via son OBLIGATORIOS en la fundamentacion — busca y cita los articulos que regulan la ${legAlimentos.viaProcesal.nombreVia} y su aplicacion a controversias de alimentos.

LEGISLACION APLICABLE EN ${estadoNombre.toUpperCase()}:
- Ley sustantiva: ${legAlimentos.leySustantiva}
- Ley adjetiva: ${legAlimentos.leyAdjetiva}
${legAlimentos.tieneCodigoFamiliar ? `- IMPORTANTE: ${estadoNombre} tiene CODIGO FAMILIAR AUTONOMO. Cita el ${legAlimentos.leySustantiva}, NO el Codigo Civil.` : `- IMPORTANTE: Cita el ${legAlimentos.leySustantiva}, NO el Codigo Civil Federal.`}

ARTICULOS DEL ${abrevAdj} QUE DEBES CITAR (busca cada uno con web_search):
- OBLIGATORIOS: articulos que establecen la ${legAlimentos.viaProcesal.nombreVia}, competencia del juzgado familiar, pension provisional.
- PERMITIDOS: requisitos de la demanda, autorizados en juicio.
- PROHIBIDOS: ejecucion de sentencia, recursos, embargos, remates, jurisdiccion voluntaria, juicios especiales.
- Si NO tienes certeza del numero de articulo, BUSCA con web_search: "${estadoNombre} ${abrevAdj} articulo (tema)". Realiza multiples busquedas hasta encontrarlo.
- NUNCA uses placeholders entre corchetes. Si tras buscar no encuentras el articulo, omite esa cita.

CONTENIDO DEL ESCRITO:
- Calcula la pension proporcional a las necesidades del acreedor alimentario y las posibilidades del deudor alimentario.
- Solicita como medida provisional el aseguramiento de alimentos (pension provisional desde la admision de la demanda).
- Incluye la solicitud de descuento via nomina si el demandado es asalariado.
- Menciona el interes superior de las infancias si hay hijos involucrados.
- TERMINOLOGIA: Usa "infancias" en lugar de "menores de edad" o "menores" en todo el documento.
- Solicita que se aperciba al demandado del delito de incumplimiento de obligaciones alimentarias.
- FUNDAMENTACION SUSTANTIVA: Cita articulos del ${abrevSust} del estado que regulen ESPECIFICAMENTE: obligacion alimentaria, concepto de alimentos, personas obligadas, proporcionalidad, aseguramiento. NO cites articulos genericos.
- En los PUNTOS PETITORIOS senala: "Tener por presentada la demanda en la VIA SUMARIA y forma propuestas."`;
    }

    case 'denuncia_mp':
      return `INSTRUCCIONES ADICIONALES PARA DENUNCIA ANTE EL MINISTERIO PUBLICO:
- Narra los hechos en orden cronologico y con detalle suficiente.
- Identifica claramente el tipo penal que se actualiza.
- REGLA CRITICA DE ARTICULOS: Los articulos del Codigo Penal que cites DEBEN corresponder EXACTAMENTE al delito denunciado. Si el delito es robo, cita SOLO articulos de robo. Si es fraude, SOLO de fraude. NUNCA cites articulos de un delito distinto al denunciado. Si no conoces el numero exacto del articulo, BUSCA con web_search "Codigo Penal [estado] articulo [delito]". NUNCA uses placeholders entre corchetes.
- TERMINOLOGIA CORRECTA (CNPP vigente):
  * NO uses "pruebas" — en etapa de investigacion son "datos de prueba" y "actos de investigacion".
  * NO uses "Inspeccion Ministerial" — se llama "Inspeccion del Lugar de los Hechos".
  * NO uses "averiguacion previa" — se llama "carpeta de investigacion".
  * NO uses "cuerpo del delito" — se dice "hecho que la ley senala como delito".
  * NO uses "auto de formal prision" — se dice "auto de vinculacion a proceso".
- La seccion de evidencias debe titularse "A C T O S   D E   I N V E S T I G A C I O N" (no "PRUEBAS").
- Solicita las diligencias de investigacion pertinentes al MP (inspeccion del lugar, peritajes, recoleccion de indicios).
- Solicita medidas de proteccion si hay riesgo para la victima.`;

    case 'divorcio_voluntario': {
      const estadoDiv = datos?.estadoRepublica ?? '';
      const legDiv = getLegislacionEstatal(estadoDiv);
      const estadoNombreDiv = getEstadoById(estadoDiv)?.nombre ?? estadoDiv;
      return `INSTRUCCIONES ADICIONALES PARA DIVORCIO VOLUNTARIO:

CONTENIDO DEL ESCRITO:
- Incluye el convenio de divorcio completo con todos los acuerdos.
- Detalla la situacion de las infancias (guarda, custodia, visitas, alimentos).
- TERMINOLOGIA: Usa "infancias" en lugar de "menores de edad" o "menores" en todo el documento.
- Especifica la liquidacion de la sociedad conyugal o separacion de bienes.
- Incluye acuerdos sobre el domicilio conyugal.
- Menciona la compensacion a que tenga derecho el conyuge que se dedico al hogar.

LEGISLACION APLICABLE EN ${estadoNombreDiv.toUpperCase()}:
- Ley sustantiva: ${legDiv.leySustantiva}
- Ley adjetiva: ${legDiv.leyAdjetiva}

BUSQUEDAS WEB OBLIGATORIAS PARA FUNDAMENTACION:
Realiza MULTIPLES busquedas web ANTES de citar cualquier articulo. Busca CADA tema por separado:
1. Busca: "divorcio voluntario mutuo consentimiento ${legDiv.leySustantiva} articulo" — articulos que regulan el divorcio voluntario.
2. Busca: "convenio divorcio voluntario contenido requisitos ${legDiv.leySustantiva}" — que debe contener el convenio.
3. Busca: "efectos divorcio hijos guarda custodia ${legDiv.leySustantiva}" — efectos respecto de las infancias.
4. Busca: "regimen patrimonial sociedad conyugal liquidacion divorcio ${legDiv.leySustantiva}" — bienes y regimen patrimonial.
5. Busca: "pension alimenticia conyuges divorcio ${legDiv.leySustantiva}" — alimentos entre conyuges.
6. Busca: "guarda custodia infancias ${legDiv.leySustantiva} articulo" — guarda y custodia.
7. Busca: "procedimiento divorcio voluntario jurisdiccion voluntaria ${legDiv.leyAdjetiva}" — via procesal aplicable.

REGLA DE VALIDACION — VERIFICAR CADA ARTICULO ANTES DE CITARLO:
- Antes de incluir CUALQUIER numero de articulo, busca: "articulo [NUMERO] ${legDiv.leySustantiva} divorcio" para confirmar que ese articulo EXISTE y se refiere al tema que estas fundamentando.
- Si la busqueda NO confirma el articulo, NO lo cites. Busca el articulo correcto.
- Es MEJOR citar 3 articulos verificados que 10 articulos inventados o incorrectos.
- NUNCA uses placeholders entre corchetes. Si no encontraste el articulo, omite esa cita.

ARTICULOS PROHIBIDOS — NUNCA cites articulos sobre estos temas (NO aplican a divorcio voluntario):
- Divorcio necesario o contencioso (el voluntario NO necesita causal ni demanda contra el otro conyuge).
- Causales de divorcio (adulterio, sevicia, abandono, etc.) — el divorcio voluntario es por mutuo consentimiento, SIN causales.
- Procedimiento ordinario civil o juicio ordinario — el divorcio voluntario tiene su PROPIO procedimiento (jurisdiccion voluntaria o via especial).
- Emplazamiento o contestacion de demanda — en divorcio voluntario ambos son copromoventes, NO hay parte demandada.
- Articulos de otros estados — SOLO cita legislacion de ${estadoNombreDiv}.`;
    }

    case 'querella':
      return `INSTRUCCIONES ADICIONALES PARA QUERELLA:
- Especifica que se trata de un delito perseguible por querella.
- Manifiesta expresamente la voluntad de que se investigue y sancione.
- Narra los hechos constitutivos del delito con precision.
- REGLA CRITICA: Los articulos del Codigo Penal citados DEBEN corresponder EXACTAMENTE al delito querellado. NUNCA cites articulos de otros delitos.
- TERMINOLOGIA: Usa "datos de prueba" y "actos de investigacion" (NO "pruebas"). Usa "Inspeccion del Lugar de los Hechos" (NO "Inspeccion Ministerial"). Usa "carpeta de investigacion" (NO "averiguacion previa").
- La seccion de evidencias debe titularse "A C T O S   D E   I N V E S T I G A C I O N".
- Solicita las medidas cautelares y de proteccion que correspondan.`;

    case 'contestacion_demanda': {
      const df = datos?.datosFormulario ?? {};
      const juzgadoRadicacion = df.juzgado || '';
      const tipoJuicio = df.tipo_juicio || '';
      const numExpediente = df.numero_expediente || '';
      const fechaRadicacion = df.fecha_radicacion || '';
      const plazoContestacion = df.plazo_contestacion || '';
      const medidasProvisionales = df.medidas_provisionales || '';

      let instrJuzgado = '';
      if (juzgadoRadicacion && juzgadoRadicacion !== 'No especificado') {
        instrJuzgado = `
AUTORIDAD QUE RADICO EL ASUNTO (extraida del acuerdo de radicacion):
- La contestacion DEBE dirigirse EXACTAMENTE a: "${juzgadoRadicacion}"
- NO cambies, parafrasees ni abrevies este nombre. Usalo TAL CUAL en el encabezado del escrito.
- Numero de expediente: ${numExpediente || '(pendiente de que el usuario lo proporcione)'}`;
      }

      let instrTipoJuicio = '';
      if (tipoJuicio && tipoJuicio !== 'No especificado') {
        instrTipoJuicio = `
TIPO DE JUICIO ADMITIDO: ${tipoJuicio}
- La contestacion debe corresponder al tipo de juicio que admitio el juzgado.
- El epigrafe debe senalar: "Expediente: ${numExpediente || '___'}" y "Asunto.- Contestacion de demanda en ${tipoJuicio}".`;
      }

      let instrPlazo = '';
      if (plazoContestacion && plazoContestacion !== 'No especificado') {
        instrPlazo = `
PLAZO PARA CONTESTAR: ${plazoContestacion} (desde la fecha de notificacion)
- Menciona en el proemio que se contesta dentro del plazo concedido por el juzgado.`;
      }

      let instrMedidas = '';
      if (medidasProvisionales && medidasProvisionales !== 'No especificado') {
        instrMedidas = `
MEDIDAS PROVISIONALES DECRETADAS POR EL JUEZ:
${medidasProvisionales}
- Ten en cuenta estas medidas al redactar la defensa y, si procede, solicita su revocacion o modificacion en los puntos petitorios.`;
      }

      return `INSTRUCCIONES ADICIONALES PARA CONTESTACION DE DEMANDA:
${instrJuzgado}
${instrTipoJuicio}
${instrPlazo}
${instrMedidas}

ESTRUCTURA DE LA CONTESTACION:
- Contesta cada hecho de la demanda punto por punto (afirmando, negando o declarando ignorancia). NUNCA dejes un hecho sin contestar.
- Opone las excepciones y defensas que correspondan. Las excepciones DEBEN existir en el CPC del estado — no inventes excepciones.
- Ofrece las pruebas pertinentes para cada argumento.
- Incluye reconvencion si los datos del usuario lo sugieren.
- Manifiesta lo que corresponda respecto a documentos base de la accion.
- FUNDAMENTACION: Cita articulos del CPC del estado para el plazo y forma de contestacion, excepciones procesales admisibles y cargas del demandado. Cita articulos del CC del estado para defensas de fondo. VERIFICA que cada articulo exista y corresponda al tema especifico. NO mezcles legislacion de diferentes estados.`;
    }

    case 'amparo_indirecto_penal': {
      const defensor = datos?.datosFormulario?.nombre_defensor ?? '';
      const quejoso = datos?.datosFormulario?.nombre_quejoso ?? '';
      const esMismoPromovente = !defensor || defensor.toLowerCase().includes(quejoso.split(' ')[0].toLowerCase());
      const promovente = defensor || quejoso;
      return `INSTRUCCIONES ADICIONALES PARA DEMANDA DE AMPARO INDIRECTO PENAL (ORDEN DE APREHENSION):

IMPORTANTE SOBRE EL PROMOVENTE:
- El campo "Nombre Defensor" dice: "${promovente}"
- El campo "Nombre Quejoso" dice: "${quejoso}"
- Usa "${promovente}" como la persona que suscribe y presenta el escrito (el que dice "comparezco").
- ${esMismoPromovente ? 'El promovente ES el mismo quejoso (comparece por propio derecho).' : `El promovente es el DEFENSOR PARTICULAR del quejoso "${quejoso}". Usa la fórmula: "${promovente}, en mi carácter de defensor particular del quejoso ${quejoso}..."`}
- NUNCA uses el correo electrónico para inferir nombres. Usa SOLO los campos "nombre_defensor" y "nombre_quejoso".

ESTRUCTURA OBLIGATORIA DEL ESCRITO (SIN INDICE):
El escrito NO debe llevar indice ni tabla de contenido. La estructura es:
1. Epigrafe (arriba a la derecha)
2. Autoridad a quien se dirige (Juez de Distrito)
3. Proemio con datos del promovente (defensor o quejoso según lo indicado arriba)
4. AUTORIDADES RESPONSABLES (todas las que el usuario proporciono, numeradas)
5. ACTO RECLAMADO: Siempre es "La Privacion Ilegal de la Libertad a traves de la Orden de Aprehension girada en contra del quejoso"
6. PRECEPTOS CONSTITUCIONALES VIOLADOS (articulos 1, 14, 16, 19, 20 de la CPEUM)
7. H E C H O S — Antes de narrar los hechos, escribe: "Bajo protesta de decir verdad, manifiesto que son ciertos los siguientes:"
8. C O N C E P T O S   D E   V I O L A C I O N (ver estructura abajo)
9. SUSPENSION DEL ACTO RECLAMADO
10. P U N T O S   P E T I T O R I O S
11. Protesta, lugar, fecha y firma

CONCEPTOS DE VIOLACION — ESTRUCTURA OBLIGATORIA:
Cada concepto de violacion debe ser AMPLIO (minimo 2 paginas cada uno) y debe contener:

**PRIMER CONCEPTO DE VIOLACION**
Fuente del Concepto de Violacion: (explicar de donde surge la violacion constitucional, ej: "Del analisis de la orden de aprehension se advierte que...")
Articulos Transgredidos: (citar los articulos especificos de la Constitucion, CNPP, tratados internacionales que fueron violados)
Argumento del Concepto de Violacion: (desarrollar ampliamente el argumento juridico con:
  - Explicacion detallada de por que se transgredieron los articulos citados
  - Citas textuales de jurisprudencia y tesis de la SCJN y Tribunales Colegiados
  - Razonamiento logico-juridico que demuestre la inconstitucionalidad
  - Referencia al CNPP y la Ley de Amparo)

**SEGUNDO CONCEPTO DE VIOLACION** (misma estructura)
**TERCER CONCEPTO DE VIOLACION** (misma estructura)

Genera MINIMO 3 conceptos de violacion, por ejemplo:
1. Violacion al principio de presuncion de inocencia (art. 20 apartado B fraccion I CPEUM)
2. Falta de fundamentacion y motivacion de la orden de aprehension (art. 16 CPEUM)
3. Violacion al debido proceso y derecho a la defensa adecuada (art. 14 y 20 CPEUM)

SUSPENSION DEL ACTO RECLAMADO:
- Solicita la suspension de plano y de oficio por tratarse de actos que importan peligro de privacion de la vida y ataques a la libertad personal fuera de procedimiento judicial (art. 126 de la Ley de Amparo).
- Fundamenta en los articulos 125, 126, 128, 129, 130, 131, 138 y 139 de la Ley de Amparo.`;
    }

    case 'amparo_indirecto_familiar':
      return `INSTRUCCIONES ADICIONALES PARA DEMANDA DE AMPARO INDIRECTO FAMILIAR:
- Identifica con precision el acto reclamado y la autoridad responsable.
- Desarrolla los conceptos de violacion de manera clara y fundamentada.
- Solicita la suspension del acto reclamado (provisional e inmediato si procede, y definitiva).
- Incluye los hechos del caso de forma cronologica.
- Senala los derechos humanos y garantias constitucionales violados.
- Menciona jurisprudencia y tesis aplicables si es pertinente.`;

    case 'amparo_indirecto_laboral':
      return `INSTRUCCIONES ADICIONALES PARA DEMANDA DE AMPARO INDIRECTO LABORAL:
- Identifica con precision el acto reclamado (laudo, resolucion, acto de autoridad laboral).
- Senala como autoridad responsable al Tribunal Laboral, Junta de Conciliacion y Arbitraje, o autoridad administrativa que emitio el acto.
- Desarrolla los conceptos de violacion fundamentando en los articulos 1, 5, 14, 16, 17 y 123 de la CPEUM.
- Cita la Ley Federal del Trabajo y la Ley de Amparo en los articulos aplicables.
- Solicita la suspension del acto reclamado (art. 125-131 de la Ley de Amparo).
- Incluye los hechos en orden cronologico bajo protesta de decir verdad.
- Genera minimo 3 conceptos de violacion amplios y fundamentados con jurisprudencia laboral.
- Menciona el principio de suplencia de la queja deficiente a favor del trabajador (art. 79 fraccion V Ley de Amparo).`;

    case 'guardia_custodia':
      return `INSTRUCCIONES ADICIONALES PARA GUARDA Y CUSTODIA:
- Fundamenta en el interes superior de las infancias como principio rector (art. 4 CPEUM, Convencion sobre los Derechos del Nino).
- TERMINOLOGIA: Usa "infancias" en lugar de "menores de edad" o "menores" en todo el documento.
- Describe la situacion actual de convivencia y las razones por las que se solicita la guarda y custodia.
- Solicita un regimen de convivencia para el progenitor que no tendra la custodia.
- Incluye la solicitud de pension alimenticia si corresponde.
- Cita los articulos del Codigo Familiar o Civil del estado que regulan la guarda y custodia.
- Solicita las medidas provisionales que procedan (guarda provisional, prohibicion de salida del pais, etc.).
- Menciona la obligacion del juez de escuchar a las infancias en atencion a su edad y grado de madurez.`;

    case 'pension_adulto_mayor':
      return `INSTRUCCIONES ADICIONALES PARA PENSION ALIMENTICIA DE ADULTO MAYOR:
- Fundamenta en el derecho de los adultos mayores a recibir alimentos de sus descendientes.
- Cita los articulos del Codigo Familiar o Civil del estado que establecen la obligacion alimentaria reciproca (ascendientes-descendientes).
- Describe las necesidades del acreedor alimentario (adulto mayor) y la imposibilidad de allegarse alimentos por si mismo.
- Senala las posibilidades economicas de los obligados alimentarios (hijos).
- Solicita pension provisional desde la admision de la demanda.
- Menciona la Ley de los Derechos de las Personas Adultas Mayores si es aplicable en el estado.
- Incluye la solicitud de descuento via nomina si los obligados son asalariados.
- BUSQUEDAS WEB: Busca los articulos especificos del estado que regulen la obligacion alimentaria entre ascendientes y descendientes.`;

    case 'recurso_apelacion':
      return `INSTRUCCIONES ADICIONALES PARA RECURSO DE APELACION:
- Identifica con precision la resolucion que se apela (sentencia definitiva, auto, interlocutoria).
- Senala la fecha de notificacion y que el recurso se interpone dentro del plazo legal.
- Desarrolla los agravios de forma clara y concreta, senalando:
  1. La parte de la sentencia que se impugna.
  2. El precepto legal violado o inexactamente aplicado.
  3. Los motivos por los que se estima que hubo la violacion.
  4. El nexo entre la violacion y el sentido del fallo.
- Cada agravio debe ser autonomo y suficiente por si mismo.
- Cita jurisprudencia y tesis aplicables para reforzar los agravios.
- Fundamenta en los articulos del CPC del estado que regulan el recurso de apelacion (procedencia, plazo, tramitacion).
- Solicita la revocacion o modificacion de la sentencia apelada y precisa el sentido que debe tener la nueva resolucion.
- REGLA: NUNCA inventes numeros de articulo. Si no encuentras el exacto, busca con web_search.`;

    case 'recurso_revision_amparo':
      return `INSTRUCCIONES ADICIONALES PARA RECURSO DE REVISION EN AMPARO:
- Identifica con precision la sentencia de amparo que se recurre (juzgado, numero de expediente, fecha).
- Fundamenta la procedencia del recurso en los articulos 81, 82, 83, 84, 86 y 88 de la Ley de Amparo.
- Desarrolla los agravios de forma amplia y fundada, senalando:
  1. La parte de la sentencia de amparo que se combate.
  2. Los preceptos legales violados o inexactamente aplicados por el juez de distrito.
  3. Los razonamientos logico-juridicos que demuestren la violacion.
- Cita jurisprudencia de la SCJN y Tribunales Colegiados de Circuito.
- Solicita la revocacion de la sentencia y que se conceda el amparo y proteccion de la justicia federal.
- Menciona si existe cuestion de constitucionalidad subsistente que haga competente a la SCJN o a un Tribunal Colegiado.
- Incluye la peticion de que se deje insubsistente la sentencia recurrida.`;

    case 'queja':
      return `INSTRUCCIONES ADICIONALES PARA RECURSO DE QUEJA:
- Identifica el acto o resolucion materia de la queja (auto, proveido, actuacion del juez de distrito).
- Senala la fraccion del articulo 97 de la Ley de Amparo que fundamenta la procedencia de la queja.
- Desarrolla los agravios de forma clara y precisa, senalando:
  1. La resolucion o actuacion que se combate.
  2. Los preceptos legales violados.
  3. Los razonamientos que demuestren la ilegalidad del acto.
- Fundamenta en los articulos 97, 98, 99, 100 y 101 de la Ley de Amparo.
- Menciona el plazo en que se interpone (5 dias para la mayoria de los supuestos).
- Solicita que se declare fundada la queja y se revoque o modifique la resolucion combatida.
- Cita jurisprudencia y tesis aplicables del Poder Judicial de la Federacion.`;

    default:
      return `Genera un escrito juridico completo, formal y profesional que cumpla con todos los requisitos procesales de la legislacion mexicana vigente.`;
  }
}

function extraerAutoridad(texto: string): string {
  // Buscar patrones comunes de encabezamiento de autoridad
  const patrones = [
    /(?:C\.|CIUDADANO|H\.)?\s*(JUEZ[^\n.;]*)/i,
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
