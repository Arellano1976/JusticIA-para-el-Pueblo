// ══════════════════════════════════════════════════════════════
// Generador Jurídico — Pipeline de 4 pasos
// Implementa Skills 4 + 5A + 5B + 5C + 6 del Proyecto Precedentes
// ══════════════════════════════════════════════════════════════

import { getEstadoById } from '@/config/estados-mexico';
// Módulo A — Escritos sin argumentación técnica (ciudadanos)
import { getPromptDemandaAlimentos } from '@/config/prompts/demanda-alimentos';
import { getPromptDenunciaMP } from '@/config/prompts/denuncia-mp';
import { getPromptQuerella } from '@/config/prompts/querella';
import { getPromptDivorcioVoluntario } from '@/config/prompts/divorcio-voluntario';
import { getPromptContestacionDemanda } from '@/config/prompts/contestacion-demanda';
import { getPromptPensionAdultoMayor } from '@/config/prompts/pension-adulto-mayor';
import { getPromptGuardaCustodia } from '@/config/prompts/guarda-custodia';
// Módulo B — Escritos con argumentación técnica (abogados)
import { getPromptAmparoIndirectoPenal } from '@/config/prompts/amparo-indirecto-penal';
import { getPromptAmparoIndirectoFamiliar } from '@/config/prompts/amparo-indirecto-familiar';
import { getPromptAmparoIndirectoLaboral } from '@/config/prompts/amparo-indirecto-laboral';
import { getPromptRecursoApelacion } from '@/config/prompts/recurso-apelacion';
import { getPromptRecursoRevisionAmparo } from '@/config/prompts/recurso-revision-amparo';
import { getPromptRecursoQueja } from '@/config/prompts/recurso-queja';

// ─── Interfaces ──────────────────────────────────────────────

export interface DatosDocumento {
  tipoEscrito: string;
  estadoRepublica: string;
  datosFormulario: Record<string, any>;
  planUsuario?: 'gratuito' | 'documentos' | 'abogado';
  usuarioPortalJudicial?: string;
}

export interface Clasificacion {
  materia: string;
  autoridad: string;
  viaProcesal: string;
  usaCNCPF: boolean;
  codigoAplicable: string;
  modulo: 'A' | 'B';
  nombreEstado: string;
}

export interface DocumentoGenerado {
  textoCompleto: string;
  autoridad: string;
  materia: string;
  fundamentoLegal: string[];
}

// ══════════════════════════════════════════════════════════════
// PASO 1 — SKILL 4: CLASIFICADOR DE ESCRITO Y RECURSO
// ══════════════════════════════════════════════════════════════

// Mapeo de tipo de escrito → materia jurídica
const MATERIA_POR_TIPO: Record<string, string> = {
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
  recurso_apelacion: 'penal',
  recurso_revision_amparo: 'amparo',
  queja: 'amparo',
};

// Tipos de escrito que requieren Módulo B (argumentación técnica)
const TIPOS_MODULO_B = new Set([
  'amparo_indirecto_penal',
  'amparo_indirecto_familiar',
  'amparo_indirecto_laboral',
  'amparo_directo_civil',
  'amparo_directo_penal',
  'amparo_directo_laboral',
  'amparo_directo_fiscal',
  'recurso_apelacion',
  'recurso_revision_amparo',
  'queja',
]);

// ─── Detección CNCPF por estado ─────────────────────────────
// El Código Nacional de Procedimientos Civiles y Familiares
// se adopta estado por estado. Este set se actualiza conforme
// cada estado publique su decreto de adopción.
const ESTADOS_CON_CNCPF = new Set<string>([
  // Hasta abril 2026, el CNCPF está en proceso de implementación.
  // Los estados van adoptándolo gradualmente.
  // Actualizar este set conforme se confirme cada adopción.
]);

function detectarCNCPF(estado: string): boolean {
  return ESTADOS_CON_CNCPF.has(estado);
}

function obtenerCodigoAplicable(materia: string, estado: string, usaCNCPF: boolean): string {
  const estadoInfo = getEstadoById(estado);
  const nombre = estadoInfo?.nombre ?? estado;

  if (usaCNCPF) {
    return 'Código Nacional de Procedimientos Civiles y Familiares';
  }

  switch (materia) {
    case 'familiar':
      return `Código Civil/Familiar y Código de Procedimientos Civiles/Familiares del Estado de ${nombre}`;
    case 'civil':
      return `Código Civil y Código de Procedimientos Civiles del Estado de ${nombre}`;
    case 'penal':
      return `Código Penal y Código Nacional de Procedimientos Penales del Estado de ${nombre}`;
    case 'amparo':
      return 'Ley de Amparo, Reglamentaria de los Artículos 103 y 107 de la CPEUM';
    default:
      return `Legislación aplicable del Estado de ${nombre}`;
  }
}

function obtenerViaProcesal(tipoEscrito: string, materia: string): string {
  switch (tipoEscrito) {
    case 'demanda_alimentos':
      return 'Controversia del orden familiar / Juicio de alimentos';
    case 'divorcio_voluntario':
      return 'Divorcio voluntario / Divorcio por mutuo consentimiento';
    case 'denuncia_mp':
      return 'Denuncia de hechos (delito perseguible de oficio)';
    case 'querella':
      return 'Querella (delito perseguible a petición de parte)';
    case 'contestacion_demanda':
      return 'Contestación de demanda en la vía ordinaria civil';
    case 'amparo_indirecto_penal':
    case 'amparo_indirecto_familiar':
    case 'amparo_indirecto_laboral':
      return 'Demanda de amparo indirecto';
    case 'recurso_apelacion':
      return 'Recurso de apelación';
    case 'recurso_revision_amparo':
      return 'Recurso de revisión en amparo';
    case 'queja':
      return 'Recurso de queja';
    default:
      return 'Vía ordinaria';
  }
}

// ─── Autoridad competente por materia y estado ──────────────

const ESTADOS_PRIMERA_INSTANCIA_FAMILIAR = new Set([
  'estado_de_mexico', 'guerrero', 'oaxaca', 'chiapas',
  'tabasco', 'veracruz', 'hidalgo', 'tlaxcala', 'nayarit',
]);

const ESTADOS_PRIMERA_INSTANCIA_CIVIL = new Set([
  'estado_de_mexico', 'guerrero', 'oaxaca', 'chiapas',
  'tabasco', 'veracruz',
]);

const MATERIA_AMPARO_POR_TIPO: Record<string, string> = {
  amparo_indirecto_penal: 'Penal',
  amparo_indirecto_familiar: 'Civil',
  amparo_indirecto_laboral: 'Laboral',
  amparo_directo_civil: 'Civil',
  amparo_directo_penal: 'Penal',
  amparo_directo_laboral: 'Laboral',
  amparo_directo_fiscal: 'Administrativa',
};

function getAutoridadCompetente(tipoEscrito: string, materia: string, estado: string): string {
  const estadoInfo = getEstadoById(estado);
  const nombre = estadoInfo?.nombre ?? estado;

  switch (materia) {
    case 'familiar': {
      if (estado === 'ciudad_de_mexico') {
        return 'C. JUEZ DE LO FAMILIAR EN TURNO DEL TRIBUNAL SUPERIOR DE JUSTICIA DE LA CIUDAD DE MÉXICO';
      }
      if (ESTADOS_PRIMERA_INSTANCIA_FAMILIAR.has(estado)) {
        return `C. JUEZ DE PRIMERA INSTANCIA EN MATERIA FAMILIAR EN TURNO DEL DISTRITO JUDICIAL CORRESPONDIENTE EN EL ESTADO DE ${nombre.toUpperCase()}`;
      }
      return `C. JUEZ FAMILIAR EN TURNO DEL DISTRITO JUDICIAL DE ${nombre.toUpperCase()}`;
    }

    case 'penal': {
      if (estado === 'ciudad_de_mexico') {
        return 'C. AGENTE DEL MINISTERIO PÚBLICO EN TURNO DE LA FISCALÍA GENERAL DE JUSTICIA DE LA CIUDAD DE MÉXICO';
      }
      return `C. AGENTE DEL MINISTERIO PÚBLICO EN TURNO DE LA FISCALÍA GENERAL DEL ESTADO DE ${nombre.toUpperCase()}`;
    }

    case 'civil': {
      if (estado === 'ciudad_de_mexico') {
        return 'C. JUEZ DE LO CIVIL EN TURNO DEL TRIBUNAL SUPERIOR DE JUSTICIA DE LA CIUDAD DE MÉXICO';
      }
      if (ESTADOS_PRIMERA_INSTANCIA_CIVIL.has(estado)) {
        return `C. JUEZ DE PRIMERA INSTANCIA EN MATERIA CIVIL EN TURNO DEL DISTRITO JUDICIAL CORRESPONDIENTE EN EL ESTADO DE ${nombre.toUpperCase()}`;
      }
      return `C. JUEZ CIVIL EN TURNO DEL DISTRITO JUDICIAL DE ${nombre.toUpperCase()}`;
    }

    case 'amparo': {
      const materiaAmparo = MATERIA_AMPARO_POR_TIPO[tipoEscrito] ?? 'Mixta';
      return `C. JUEZ DE DISTRITO EN MATERIA ${materiaAmparo.toUpperCase()} EN EL ESTADO DE ${nombre.toUpperCase()}`;
    }

    default:
      return `C. AUTORIDAD JUDICIAL DEL ESTADO DE ${nombre.toUpperCase()}`;
  }
}

/**
 * PASO 1: Clasifica el escrito determinando materia, autoridad,
 * vía procesal, si aplica CNCPF, y qué módulo del Skill 5 usar.
 */
export function clasificarEscrito(
  tipoEscrito: string,
  estado: string,
  planUsuario: string = 'gratuito'
): Clasificacion {
  const materia = MATERIA_POR_TIPO[tipoEscrito] ?? 'civil';
  const usaCNCPF = detectarCNCPF(estado);
  const autoridad = getAutoridadCompetente(tipoEscrito, materia, estado);
  const viaProcesal = obtenerViaProcesal(tipoEscrito, materia);
  const codigoAplicable = obtenerCodigoAplicable(materia, estado, usaCNCPF);
  const estadoInfo = getEstadoById(estado);
  const nombreEstado = estadoInfo?.nombre ?? estado;

  // Determinar módulo: B solo para abogados con escritos técnicos
  let modulo: 'A' | 'B' = 'A';
  if (planUsuario === 'abogado' && TIPOS_MODULO_B.has(tipoEscrito)) {
    modulo = 'B';
  }

  return {
    materia,
    autoridad,
    viaProcesal,
    usaCNCPF,
    codigoAplicable,
    modulo,
    nombreEstado,
  };
}

// ══════════════════════════════════════════════════════════════
// PASO 2 — SKILL 5A/5B: CONSTRUIR PROMPT SEGÚN MÓDULO
// ══════════════════════════════════════════════════════════════

type PromptBuilder = (
  datos: Record<string, any>,
  estado: string,
  nombreEstado: string,
  autoridad: string,
  usaCNCPF: boolean
) => string;

// Módulo A: escritos sin argumentación técnica (ciudadanos)
const PROMPT_BUILDERS_A: Record<string, PromptBuilder> = {
  demanda_alimentos: getPromptDemandaAlimentos,
  denuncia_mp: getPromptDenunciaMP,
  querella: getPromptQuerella,
  divorcio_voluntario: getPromptDivorcioVoluntario,
  contestacion_demanda: getPromptContestacionDemanda,
  pension_adulto_mayor: getPromptPensionAdultoMayor,
  guardia_custodia: getPromptGuardaCustodia,
};

// Módulo B: escritos con argumentación técnica (abogados)
// Conceptos de violación (amparo) o agravios (apelación/revisión/queja)
const PROMPT_BUILDERS_B: Record<string, PromptBuilder> = {
  amparo_indirecto_penal: getPromptAmparoIndirectoPenal,
  amparo_indirecto_familiar: getPromptAmparoIndirectoFamiliar,
  amparo_indirecto_laboral: getPromptAmparoIndirectoLaboral,
  recurso_apelacion: getPromptRecursoApelacion,
  recurso_revision_amparo: getPromptRecursoRevisionAmparo,
  queja: getPromptRecursoQueja,
};

// Unificado: primero busca en B (si aplica), luego en A
const PROMPT_BUILDERS: Record<string, PromptBuilder> = {
  ...PROMPT_BUILDERS_A,
  ...PROMPT_BUILDERS_B,
};

/**
 * PASO 2: Construye el prompt completo seleccionando el builder
 * correcto según tipo de escrito, módulo (A/B) y plan del usuario.
 */
export function construirPrompt(datos: DatosDocumento): string {
  const clasificacion = clasificarEscrito(
    datos.tipoEscrito,
    datos.estadoRepublica,
    datos.planUsuario ?? 'gratuito'
  );

  // Seleccionar builder según módulo
  let builder: PromptBuilder | undefined;
  if (clasificacion.modulo === 'B') {
    builder = PROMPT_BUILDERS_B[datos.tipoEscrito];
  }
  if (!builder) {
    builder = PROMPT_BUILDERS_A[datos.tipoEscrito];
  }
  if (!builder) {
    return construirPromptGenerico(datos, clasificacion);
  }

  let prompt = builder(
    datos.datosFormulario,
    datos.estadoRepublica,
    clasificacion.nombreEstado,
    clasificacion.autoridad,
    clasificacion.usaCNCPF
  );

  // Si el usuario tiene portal judicial (Plan Abogados), agregar al proemio
  if (datos.usuarioPortalJudicial) {
    prompt += `\n\nINSTRUCCIÓN ADICIONAL — NOTIFICACIÓN ELECTRÓNICA:
En el proemio, después del domicilio para notificaciones, incluir:
"Asimismo, señalo como medio de notificación electrónica el Portal de Servicios en Línea del Poder Judicial, bajo el usuario '${datos.usuarioPortalJudicial}', de conformidad con lo dispuesto en la legislación procesal aplicable."`;
  }

  // ── SKILL 5C: Refuerzo de Derecho Comparado (CourtListener) ──
  // Solo se activa para Módulo B, DESPUÉS de construir el argumento
  // desde fuentes mexicanas. Es complementario y subordinado.
  if (clasificacion.modulo === 'B') {
    prompt += INSTRUCCION_DERECHO_COMPARADO;
  }

  return prompt;
}

// ── Skill 5C — Instrucción de Derecho Comparado ─────────────
// Complementario y subordinado al argumento mexicano.
// Protocolo anti-invención estricto.
const INSTRUCCION_DERECHO_COMPARADO = `

════════════════════════════════════════════════════
INSTRUCCIÓN COMPLEMENTARIA — DERECHO COMPARADO (Skill 5C)
════════════════════════════════════════════════════

DESPUÉS de construir todos los conceptos de violación desde fuentes
mexicanas (SJF, legislación nacional, jurisprudencia de la SCJN y
Tribunales Colegiados), puedes COMPLEMENTAR la argumentación con
referencias de derecho comparado del common law estadounidense, SOLO
si conoces con certeza precedentes relevantes.

REGLAS ESTRICTAS DE DERECHO COMPARADO:
1. Las fuentes primarias SIEMPRE son mexicanas: Constitución, Ley de
   Amparo, CNPP, jurisprudencia del SJF, tesis de la SCJN.
2. El derecho comparado es SUBORDINADO — nunca puede ser el único
   fundamento de un concepto de violación.
3. PROTOCOLO ANTI-INVENCIÓN: Si no conoces con certeza un caso o
   precedente del common law, NO lo inventes. NO fabriques nombres
   de casos, citas, ni números de expediente. Si no tienes certeza,
   simplemente omite la referencia comparada.
4. Cuando incluyas derecho comparado, usa el formato:
   "A mayor abundamiento, y en calidad de derecho comparado, resulta
   ilustrativo el criterio sostenido en [caso], en el que [tribunal]
   resolvió que [principio]. Este criterio es consistente con la
   posición adoptada por la jurisprudencia mexicana en el sentido
   de que [conexión con el argumento mexicano]."
5. Ubicar las referencias de derecho comparado AL FINAL de cada
   concepto de violación, después del argumento mexicano completo,
   nunca antes ni en sustitución del argumento nacional.`;

function construirPromptGenerico(datos: DatosDocumento, clasificacion: Clasificacion): string {
  const datosSerializados = Object.entries(datos.datosFormulario)
    .map(([clave, valor]) => `- ${clave.replace(/_/g, ' ')}: ${valor}`)
    .join('\n');

  return `Eres un abogado mexicano experto en derecho ${clasificacion.materia} con más de 20 años de experiencia. Redacta un escrito jurídico formal completo para presentar ante:

${clasificacion.autoridad}

ESTADO: ${clasificacion.nombreEstado}
VÍA PROCESAL: ${clasificacion.viaProcesal}
CÓDIGO APLICABLE: ${clasificacion.codigoAplicable}

DATOS DEL CASO:
${datosSerializados}

ESTRUCTURA OBLIGATORIA:
1. Rubro/Epígrafe con la autoridad
2. Proemio con datos del promovente
3. Hechos narrados en ordinales: PRIMERO.-, SEGUNDO.-, TERCERO.-
4. Fundamentos de derecho citando legislación vigente
5. Pruebas en CINCO categorías: documental pública, documental privada, testimonial, presuncional legal y humana, instrumental de actuaciones
6. Puntos petitorios numerados
7. Cierre: "PROTESTO LO NECESARIO." seguido de lugar, fecha y firma

No incluyas notas ni comentarios. El documento debe estar listo para imprimir y presentar.`;
}

// ══════════════════════════════════════════════════════════════
// PASO 3 — Se ejecuta en la API route (llamada a Anthropic)
// ══════════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════════
// PASO 4 — SKILLS 6 + 7: ENSAMBLAR Y PROCESAR RESPUESTA
// ══════════════════════════════════════════════════════════════

/**
 * PASO 4: Procesa la respuesta cruda del modelo de IA,
 * limpia el texto y extrae metadatos del documento.
 */
export function procesarRespuestaIA(respuesta: string): DocumentoGenerado {
  let texto = respuesta.trim();

  // Limpiar bloques de markdown si el modelo los incluyó
  texto = texto.replace(/^```[\w]*\n?/, '');
  texto = texto.replace(/\n?```\s*$/, '');
  texto = texto.trim();

  return {
    textoCompleto: texto,
    autoridad: extraerAutoridad(texto),
    materia: extraerMateria(texto),
    fundamentoLegal: extraerFundamentosLegales(texto),
  };
}

// ─── Validación de campos requeridos ────────────────────────

const CAMPOS_REQUERIDOS: Record<string, string[]> = {
  demanda_alimentos: [
    'nombre_promovente', 'nombre_demandado', 'relacion',
    'domicilio_promovente', 'necesidades', 'hechos',
  ],
  denuncia_mp: [
    'nombre_denunciante', 'tipo_delito',
    'fecha_hechos', 'lugar_hechos', 'narracion_hechos',
  ],
  querella: [
    'nombre_querellante', 'tipo_delito',
    'fecha_hechos', 'lugar_hechos', 'narracion_hechos',
  ],
  divorcio_voluntario: [
    'nombre_conyuge1', 'nombre_conyuge2',
    'fecha_matrimonio',
  ],
  contestacion_demanda: [
    'nombre_demandado', 'nombre_actor',
    'numero_expediente', 'juzgado',
  ],
  amparo_indirecto_penal: [
    'nombre_quejoso', 'autoridad_responsable',
    'acto_reclamado', 'antecedentes',
  ],
  amparo_indirecto_familiar: [
    'nombre_quejoso', 'autoridad_responsable',
    'acto_reclamado', 'antecedentes',
  ],
  amparo_indirecto_laboral: [
    'nombre_quejoso', 'autoridad_responsable',
    'acto_reclamado', 'antecedentes',
  ],
  pension_adulto_mayor: [
    'nombre_promovente', 'nombre_demandado', 'relacion',
    'domicilio_promovente', 'necesidades', 'hechos',
  ],
  guardia_custodia: [
    'nombre_promovente', 'nombre_demandado', 'hijos',
    'domicilio_promovente', 'motivos', 'hechos',
  ],
  recurso_apelacion: [
    'nombre_apelante', 'autoridad_que_dicto',
    'acto_apelado', 'agravios_principales',
  ],
  recurso_revision_amparo: [
    'nombre_recurrente', 'juzgado_distrito',
    'numero_amparo', 'sentencia_recurrida', 'agravios_principales',
  ],
  queja: [
    'nombre_recurrente', 'autoridad_que_dicto',
    'acto_recurrido', 'agravios_principales',
  ],
};

export function validarRequisitos(
  tipo: string,
  datos: Record<string, any>
): { valido: boolean; faltantes: string[] } {
  const requeridos = CAMPOS_REQUERIDOS[tipo];
  if (!requeridos) {
    return { valido: true, faltantes: [] };
  }

  const faltantes = requeridos.filter(
    (campo) => !datos[campo] || datos[campo] === ''
  );

  return { valido: faltantes.length === 0, faltantes };
}

// ─── Funciones auxiliares de extracción ──────────────────────

function extraerAutoridad(texto: string): string {
  const patrones = [
    /(?:C\.|CIUDADANO|H\.)\s*(JUEZ[^\n.;]*)/i,
    /(?:C\.|CIUDADANO)\s*(AGENTE DEL MINISTERIO[^\n.;]*)/i,
    /(?:C\.|CIUDADANO)\s*(FISCAL[^\n.;]*)/i,
    /(?:C\.|CIUDADANO)\s*(MAGISTRAD[OA][^\n.;]*)/i,
    /(JUZGADO[^\n.;]*)/i,
    /(FISCAL[IÍ]A[^\n.;]*)/i,
  ];

  for (const patron of patrones) {
    const match = texto.match(patron);
    if (match) return (match[1] ?? match[0]).trim();
  }
  return '';
}

function extraerMateria(texto: string): string {
  const t = texto.toLowerCase();
  if (t.includes('amparo') && t.includes('juzgado de distrito')) return 'amparo';
  if (t.includes('ministerio p') || t.includes('fiscal')) return 'penal';
  if (t.includes('alimentos') || t.includes('familiar') || t.includes('divorcio')) return 'familiar';
  if (t.includes('civil')) return 'civil';
  return '';
}

function extraerFundamentosLegales(texto: string): string[] {
  const fundamentos: string[] = [];
  const patron = /[Aa]rt[ií]culos?\s+\d+[\w\s,y]*(?:del|de la?)\s+[^.;\n]+/g;
  for (const match of texto.matchAll(patron)) {
    const f = match[0].trim();
    if (f.length > 10 && f.length < 200) fundamentos.push(f);
  }
  return [...new Set(fundamentos)];
}
