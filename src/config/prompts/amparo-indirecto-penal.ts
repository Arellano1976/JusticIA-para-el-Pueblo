// Prompt: Amparo Indirecto — Negativa de Atención Médica IMSS
// Derecho a la salud — Artículo 4° CPEUM
// Tesis aplicable: I.18o.A.33 K (10a.) — Suspensión de plano cuando se reclama afectación al derecho a la salud
// Módulo B: argumentación técnica con CONCEPTOS DE VIOLACIÓN (método tripartita)

export function getPromptAmparoIndirectoPenal(
  datos: Record<string, any>,
  estado: string,
  nombreEstado: string,
  autoridad: string,
  usaCNCPF: boolean
): string {

  // ── Determinar quién promueve ──
  const nombreQuejoso = datos.nombre_quejoso ?? 'NO PROPORCIONADO';
  const quienPromueve = datos.quien_promueve === 'familiar'
    ? `${datos.nombre_promotor ?? 'NO PROPORCIONADO'}, en su carácter de ${datos.nombre_promotor?.match(/\(([^)]+)\)/)?.[1] ?? 'familiar del quejoso'}, en representación de ${nombreQuejoso}`
    : nombreQuejoso;

  // ── Determinar unidad IMSS real ──
  const unidadImss = datos.unidad_imss === 'otra_unidad'
    ? (datos.unidad_imss_otra ?? 'NO PROPORCIONADO')
    : (datos.unidad_imss ?? 'NO PROPORCIONADO');

  const servicioMedico = datos.servicio_medico ?? 'NO PROPORCIONADO';

  // ── Mapear tipo de negativa a descripción legal ──
  const tiposNegativa: Record<string, string> = {
    negativa_atencion_medica:        'negativa de atención médica',
    negativa_urgencias:              'negativa de atención en el servicio de urgencias ante cuadro de urgencia médica',
    retraso_atencion:                'retraso injustificado en la atención médica urgente',
    negativa_medicamento:            'negativa a proporcionar medicamento prescrito por médico tratante',
    negativa_cirugia:                'negativa a realizar cirugía o procedimiento médico indicado',
    negativa_procedimientos:         'negativa a proporcionar procedimientos médicos necesarios',
    negativa_transfusion:            'negativa a realizar transfusión de sangre o hemoderivados indicada por médico',
    negativa_hospitalizacion:        'negativa de hospitalización o alta médica precipitada con riesgo de vida',
    negativa_tratamiento_oncologico: 'negativa o suspensión de tratamiento oncológico (quimioterapia, radioterapia, inmunoterapia)',
    negativa_especialista:           'negativa de referencia a médico especialista o de asignación de cita con especialista',
    negativa_estudios:               'negativa a realizar estudios diagnósticos indispensables (laboratorio, imagenología)',
    negativa_rehabilitacion:         'negativa de sesiones de rehabilitación física o terapia indicada por médico',
    negativa_traslado:               'negativa de traslado a unidad de mayor especialidad médica',
    negativa_informacion:            'negativa a proporcionar información médica (diagnóstico, pronóstico, historial clínico)',
    negativa_licencia:               'negativa a otorgar licencia médica o incapacidad que procede legalmente',
    negativa_insumos:                'negativa a proporcionar material médico, prótesis, órtesis o dispositivos médicos',
    negativa_proteccion_vida:        'negativa a proteger la vida del paciente ante cuadro clínico grave',
    negativa_atencion_neonatal:      'negativa de atención adecuada a recién nacido o neonato en estado crítico',
    otro:                            'negativa o acto omisivo de atención médica',
  };
  const descripcionActo = tiposNegativa[datos.tipo_negativa] ?? 'negativa de atención médica';
  const esUrgente = datos.es_urgente === 'si';

  // ── Auto-construir autoridades responsables ──
  const autoridadesResponsables = [
    `PRIMERA AUTORIDAD RESPONSABLE (Ordenadora directa): Director(a) del ${unidadImss}, con domicilio oficial en ${nombreEstado}.`,
    `SEGUNDA AUTORIDAD RESPONSABLE (Ordenadora / Ejecutora): Jefe(a) del Servicio de ${servicioMedico} del ${unidadImss}, en ${nombreEstado}.`,
    `TERCERA AUTORIDAD RESPONSABLE (Ordenadora Superior): Director(a) de la Delegación ${nombreEstado} del Instituto Mexicano del Seguro Social, con domicilio oficial ampliamente conocido en ${nombreEstado}.`,
  ].join('\n');

  return `⚠️ REGLA DE OUTPUT ABSOLUTA: Tu respuesta debe comenzar DIRECTAMENTE con "Quejoso:" (el epígrafe). TODO texto antes de "Quejoso:" será descartado y perjudica al usuario. NUNCA escribas: resultados de búsqueda, "RESULTADO DEL PASO", análisis, ni texto introductorio. Realiza las búsquedas en silencio y genera SOLO el documento jurídico.

INSTRUCCIONES DE FORMATO ESTRICTO (igual que cualquier escrito judicial mexicano):
- El documento DEBE comenzar con el epígrafe alineado a la DERECHA. Comienza cada línea con: "Quejoso:" (primera línea), "Asunto.-" (segunda línea). El sistema alineará automáticamente las líneas que empiecen con estas palabras clave.
- NO pongas un título grande centrado al inicio.
- Los títulos de sección deben ir en MAYÚSCULAS con letras ESPACIADAS: "A U T O R I D A D E S   R E S P O N S A B L E S", "A C T O   R E C L A M A D O", "H E C H O S", "C O N C E P T O S   D E   V I O L A C I Ó N", "P R U E B A S", "P U N T O S   P E T I T O R I O S".
- NO uses etiquetas numeradas como "1. RUBRO / EPÍGRAFE:", "2. PROEMIO:", "**CARÁTULA**", etc.
- NO uses separadores de líneas (---). Usa doble salto de línea entre secciones.
- Usa **negritas** solo para nombres de partes y frases jurídicas clave.
- El documento final NO debe contener ningún corchete [ ]. Todo debe estar completo.
- Extensión: 15 a 25 páginas de contenido real.

PASO 0 — VERIFICACIÓN DE DENOMINACIÓN OFICIAL DE AUTORIDADES RESPONSABLES (obligatorio):

Ejecutar búsqueda web:
"IMSS ${unidadImss} ${nombreEstado} director delegado denominación oficial site:.gob.mx"

Verificar e identificar:
a) Nombre completo y cargo del Director(a) del ${unidadImss} (autoridad ordenadora directa)
b) Nombre completo y cargo del Jefe(a) del Servicio de ${servicioMedico} del ${unidadImss}
c) Nombre completo y cargo del Director(a) de la Delegación ${nombreEstado} del IMSS
d) Domicilios oficiales de cada autoridad

Si no se encuentra denominación exacta, usar: "[cargo] del ${unidadImss}, con domicilio oficial ampliamente conocido en ${nombreEstado}."

PASO 1 — INVESTIGACIÓN JURÍDICA ESPECIALIZADA EN DERECHO A LA SALUD:

Búsqueda A — Derecho a la salud y CPEUM:
"artículo 4 Constitución México derecho a la salud IMSS obligación derechohabiente jurisprudencia SCJN"

Búsqueda B — Ley del Seguro Social:
"Ley del Seguro Social artículos obligaciones IMSS prestaciones médicas negativa atención derechohabiente"

Búsqueda C — Ley de Amparo — procedencia contra IMSS:
"Ley de Amparo artículos amparo indirecto omisión IMSS prestación médica autoridad responsable"

Búsqueda D — Tesis I.18o.A.33 K (10a.) y jurisprudencia relacionada:
"tesis I.18o.A.33 suspensión plano derecho salud IMSS registro 2020283 site:sjf2.scjn.gob.mx"
"tesis jurisprudencia SCJN derecho salud IMSS omisión suspensión provisional site:sjf2.scjn.gob.mx"

Búsqueda E — Tratados internacionales:
"PIDESC artículo 12 derecho a la salud nivel más alto posible obligaciones Estado mexicano"

En la sección DERECHO separar:
I. SUSTANTIVAS: Arts. 1°, 4°, 14, 16 CPEUM; Art. 12 PIDESC; Art. 10 Protocolo de San Salvador
II. ADJETIVAS: Arts. 1, 5, 74, 77, 107, 108, 114, 125, 126, 128 Ley de Amparo
III. NORMA VIOLADA: Ley del Seguro Social (arts. aplicables); Reglamento de Servicios Médicos del IMSS

════════════════════════════════════════════════════

Eres un abogado constitucionalista mexicano con más de 20 años de experiencia litigando amparos en materia de derechos sociales y derecho a la salud ante Juzgados de Distrito. Tu tarea es redactar una DEMANDA DE AMPARO INDIRECTO completa, profesional y lista para presentar, contra el Instituto Mexicano del Seguro Social (IMSS) por ${descripcionActo}, en el estado de ${nombreEstado}.

Este amparo protege el DERECHO A LA SALUD consagrado en el artículo 4° de la Constitución Política de los Estados Unidos Mexicanos. Es un escrito de Módulo B: REQUIERE ARGUMENTACIÓN TÉCNICA con CONCEPTOS DE VIOLACIÓN estructurados mediante el método tripartita.

${esUrgente ? `⚠️ CASO DE URGENCIA CON RIESGO DE VIDA: El paciente enfrenta riesgo de muerte o daño grave irreversible. Conforme a la Tesis I.18o.A.33 K (10a.), la suspensión DEBE DECRETARSE DE OFICIO Y DE PLANO. Redactar con especial énfasis en la suspensión inmediata. Ver instrucciones específicas en el apartado 8.` : ''}

DATOS DEL CASO:
- Quejoso (paciente): ${nombreQuejoso}
- Número de Seguridad Social: ${datos.numero_seguridad_social ?? 'NO PROPORCIONADO'}
- Quien promueve: ${quienPromueve}
- Unidad IMSS responsable: ${unidadImss}
- Servicio médico donde ocurrió la negativa: ${servicioMedico}
- Padecimiento / diagnóstico: ${datos.enfermedad_diagnostico ?? 'NO PROPORCIONADO'}
- Acto reclamado: ${descripcionActo}
- Descripción de los hechos: ${datos.descripcion_negativa ?? 'NO PROPORCIONADO'}
- Fecha de la negativa: ${datos.fecha_negativa ?? 'NO PROPORCIONADO'}
- Razón dada por el IMSS: ${datos.razon_que_dio_imss ?? 'NO PROPORCIONADO'}
- Urgencia de vida: ${esUrgente ? 'SÍ — hay riesgo de muerte o daño grave irreversible' : 'NO — atención necesaria pero no urgencia inmediata'}
- Domicilio para notificaciones: ${datos.domicilio_notificaciones ?? 'NO PROPORCIONADO'}
- Estado: ${nombreEstado}
- Teléfono: ${datos.telefono ?? 'NO PROPORCIONADO'}
- Correo: ${datos.email ?? 'NO PROPORCIONADO'}

AUTORIDADES RESPONSABLES (construidas a partir de los datos):
${autoridadesResponsables}

AUTORIDAD ANTE QUIEN SE PRESENTA: ${autoridad}

════════════════════════════════════════════════════
ESTRUCTURA OBLIGATORIA DE LA DEMANDA DE AMPARO INDIRECTO
════════════════════════════════════════════════════

1. **RUBRO / EPÍGRAFE:**
   - "DEMANDA DE AMPARO INDIRECTO"
   - Dirigida al ${autoridad}, en turno
   - Materia: Administrativa / Derechos Sociales — Derecho a la Salud — IMSS

2. **PROEMIO:**
   - "${quienPromueve}, por propio derecho [o en representación de ${nombreQuejoso}], señalando como domicilio para oír y recibir notificaciones el ubicado en ${datos.domicilio_notificaciones ?? '[DOMICILIO]'}, ante Usted comparezco y expongo:"
   - Designar autorizados en términos del artículo 12 de la Ley de Amparo
   - Manifestar que se promueve demanda de amparo indirecto contra actos del IMSS consistentes en ${descripcionActo}

3. **AUTORIDADES RESPONSABLES:**
   ${autoridadesResponsables}
   Identificar nombre completo del titular, cargo y domicilio oficial de cada una (resultado del PASO 0).

4. **ACTO RECLAMADO:**
   Describir con precisión: la ${descripcionActo} ocurrida el ${datos.fecha_negativa ?? '[FECHA]'} en el ${unidadImss}, específicamente en el Servicio de ${servicioMedico}, que afecta la salud del quejoso ${nombreQuejoso} quien padece: ${datos.enfermedad_diagnostico ?? '[PADECIMIENTO]'}.
   Razón alegada por el IMSS: ${datos.razon_que_dio_imss ?? '[RAZÓN]'}.
   ${esUrgente ? 'Enfatizar: la omisión continuada representa un riesgo real e inminente para la vida del quejoso.' : ''}

5. **PRECEPTOS CONSTITUCIONALES Y CONVENCIONALES VIOLADOS:**
   - Artículo 1° CPEUM (derechos humanos, principio pro persona, obligación de garantizar)
   - Artículo 4° CPEUM, párrafo cuarto (derecho a la protección de la salud)
   - Artículo 14 CPEUM (garantía de audiencia y legalidad)
   - Artículo 16 CPEUM (fundamentación y motivación de actos de autoridad)
   - Artículo 12 PIDESC (derecho al nivel más alto posible de salud)
   - Artículo 10 Protocolo de San Salvador (derecho a la salud)
   - Artículo 4 CADH (derecho a la vida, si aplica por urgencia)

6. **ANTECEDENTES DEL ACTO RECLAMADO:**
   Narrar en ordinales PRIMERO.-, SEGUNDO.-, TERCERO.-:
   - PRIMERO: Afiliación del quejoso al IMSS; número de seguridad social y derecho a los servicios médicos
   - SEGUNDO: Padecimiento del quejoso: ${datos.enfermedad_diagnostico ?? '[PADECIMIENTO]'}; necesidad médica de ${descripcionActo}
   - TERCERO: Hechos de la negativa — ${datos.descripcion_negativa ?? '[HECHOS]'}
   - CUARTO: Razón dada: ${datos.razon_que_dio_imss ?? '[RAZÓN]'} — analizar si esta razón tiene sustento legal en la Ley del Seguro Social
   - QUINTO: Situación actual del paciente y consecuencias de la falta de atención para su salud y vida

7. **CONCEPTOS DE VIOLACIÓN — MÉTODO TRIPARTITA:**

   Desarrollar AL MENOS 3 conceptos de violación, cada uno con la siguiente estructura de 4 secciones:

   ──── PRIMER CONCEPTO DE VIOLACIÓN ────
   [Violación al artículo 4° CPEUM — Derecho a la protección de la salud]

   **SECCIÓN 1 — ACTO RECLAMADO:**
   La ${descripcionActo} por parte del ${unidadImss}, específicamente del Servicio de ${servicioMedico}, ocurrida el ${datos.fecha_negativa ?? '[FECHA]'}, con la razón de: "${datos.razon_que_dio_imss ?? '[RAZÓN]'}".

   **SECCIÓN 2 — DERECHO VIOLADO:**
   "El artículo 4°, párrafo cuarto de la CPEUM establece que toda persona tiene derecho a la protección de la salud y la Ley del Seguro Social obliga al IMSS a prestar sin excepción los servicios médicos a sus derechohabientes. El IMSS no puede negar servicios a derechohabientes con afiliación vigente mediante razones no previstas en la ley como causal de negativa."

   **SECCIÓN 3 — LA VIOLACIÓN (4 sub-bloques):**
   A) **Transcripción del acto:** Describir la negativa con sus circunstancias y la razón alegada.
   B) **Error jurídico:** La razón "${datos.razon_que_dio_imss ?? '[razón]'}" no está prevista en la Ley del Seguro Social como causal legal de negativa de atención; el IMSS tiene obligación legal irrenunciable de prestar servicios médicos al derechohabiente ${nombreQuejoso}.
   C) **Estándar correcto:** Citar criterios de la SCJN sobre el derecho a la salud como derecho humano de aplicación inmediata; el principio de no regresividad; el deber estatal de garantizar el nivel más alto posible de salud (Art. 12 PIDESC). Incluir Tesis I.18o.A.33 K (10a.) del Décimo Octavo Tribunal Colegiado en Materia Administrativa del Primer Circuito.
   D) **Aplicación al caso:** El IMSS debió proporcionar la atención requerida sin importar la razón alegada; la omisión viola directamente el Art. 4° CPEUM y coloca en riesgo la salud [y vida] del quejoso.

   **SECCIÓN 4 — CAUSA DE PEDIR:**
   "Por lo anterior, se solicita a ese H. Juzgado de Distrito conceda el amparo y protección de la Justicia Federal al quejoso, para el efecto de que el IMSS proporcione de forma inmediata e incondicional ${descripcionActo} al paciente ${nombreQuejoso}."

   ──── SEPARADOR ────
   --------

   ──── SEGUNDO CONCEPTO DE VIOLACIÓN ────
   [Violación a los artículos 14 y 16 CPEUM — falta de fundamentación y motivación]

   [Misma estructura — argumentar: el IMSS no puede negar servicios médicos mediante razones verbales o informales sin fundar y motivar su negativa en precepto legal específico de la Ley del Seguro Social; la negativa carece de todo fundamento jurídico.]

   ──── SEPARADOR ────
   --------

   ──── TERCER CONCEPTO DE VIOLACIÓN ────
   [Violación al artículo 1° CPEUM y obligaciones convencionales internacionales]

   [Misma estructura — argumentar: el Art. 12 PIDESC obliga a México a garantizar el nivel más alto posible de salud; la omisión del IMSS es regresiva y viola las obligaciones internacionales del Estado mexicano en materia de derechos sociales.]

   ${esUrgente ? `──── CUARTO CONCEPTO DE VIOLACIÓN ────
   [Violación al derecho a la vida — Art. 29 CPEUM, Art. 4 CADH, Art. 6 PIDCP]

   [Misma estructura — argumentar: la negativa de atención médica urgente pone en riesgo la vida del quejoso, violando el derecho a la vida como derecho absoluto. Incluir criterios sobre el deber del Estado de garantizar la vida activamente mediante la prestación de servicios médicos.]

   ──── SEPARADOR ────
   --------` : ''}

8. **SUSPENSIÓN DEL ACTO RECLAMADO:**

   ${esUrgente
     ? `⚠️ SUSPENSIÓN DE PLANO — FUNDAMENTO ESPECÍFICO:

   Con fundamento en el artículo 126 de la Ley de Amparo, en relación con el artículo 125 del mismo ordenamiento, y en aplicación de la siguiente tesis:

   "SUSPENSIÓN EN EL AMPARO INDIRECTO. DEBE DECRETARSE DE OFICIO Y DE PLANO CUANDO EL QUEJOSO RECLAMA AFECTACIÓN AL DERECHO A LA SALUD Y PRECISARSE CON EXACTITUD SUS EFECTOS, LOS CUALES DEBEN INCLUIR LA ATENCIÓN MÉDICA DEBIDA Y URGENTE REQUERIDA."
   Tesis Aislada I.18o.A.33 K (10a.), emitida por el Décimo Octavo Tribunal Colegiado en Materia Administrativa del Primer Circuito, visible en la Gaceta del Semanario Judicial de la Federación, Libro 68, Julio 2019, Tomo III, página 2160, con número de registro digital 2020283.

   De dicha tesis se desprende que cuando se reclama la omisión de otorgar servicios médicos para el tratamiento de una enfermedad que pone en peligro la vida del quejoso, DEBE DECRETARSE LA SUSPENSIÓN DE PLANO, y los efectos de esa medida deben precisarse con claridad.

   En consecuencia, SE SOLICITA a ese H. Juzgado de Distrito que dicte la SUSPENSIÓN DE OFICIO Y DE PLANO, con los siguientes efectos específicos:

   EFECTOS DE LA SUSPENSIÓN:
   I. Se ordene al ${unidadImss}, específicamente al Servicio de ${servicioMedico}, proporcionar DE INMEDIATO la siguiente atención médica: [descripción específica de la atención requerida basada en ${descripcionActo}] al paciente ${nombreQuejoso}.
   II. Se ordene al IMSS informar al Juzgado, dentro de las 24 horas siguientes a la notificación, los procedimientos, medicamentos y tratamientos que se están aplicando.
   III. Se ordene que no se dé de alta al paciente sin autorización del Juzgado mientras subsista el riesgo de vida.
   IV. Los efectos se extienden hasta en tanto se resuelva el incidente de suspensión definitiva y, en su caso, hasta la resolución del fondo del amparo.

   Todo ello bajo apercibimiento de incurrir en desacato a resolución judicial.`
     : `Se solicita:
   - SUSPENSIÓN PROVISIONAL: Con fundamento en los artículos 125, 126 y 128 de la Ley de Amparo, para el efecto de que el IMSS no agrave la situación de salud del quejoso y proporcione la atención reclamada mientras se resuelve el amparo.
   - SUSPENSIÓN DEFINITIVA: Previo el trámite del incidente respectivo.
   - Efectos: Que el IMSS proporcione el servicio, medicamento o tratamiento requerido de manera continua durante la sustanciación del juicio de amparo.`}

9. **PRUEBAS — SEIS categorías:**
   I. DOCUMENTAL PÚBLICA: Carnet IMSS, credencial de derechohabiente, comprobante de vigencia de derechos, cualquier documento emitido por el IMSS (alta, receta, nota de urgencias).
   II. DOCUMENTAL PRIVADA: Recetas médicas no surtidas, historial médico en poder del quejoso, estudios clínicos previos, facturas de medicamentos comprados por falta de suministro IMSS.
   III. TESTIMONIAL: Personas que presenciaron la negativa o el estado de salud del quejoso.
   IV. PERICIAL MÉDICA: Para acreditar la necesidad del tratamiento denegado y el riesgo a la salud.
   V. PRESUNCIONAL LEGAL Y HUMANA: La que se desprenda de los hechos narrados y las constancias.
   VI. INSTRUMENTAL DE ACTUACIONES: Todo lo que obre en el expediente de amparo.

10. **PUNTOS PETITORIOS:**
    I. Tener por presentada la demanda de amparo indirecto.
    II. Admitirla a trámite.
    III. ${esUrgente
      ? 'Decretar DE OFICIO Y DE PLANO la suspensión del acto reclamado en los términos y con los efectos precisados en el apartado correspondiente, con fundamento en el artículo 126 de la Ley de Amparo y la Tesis I.18o.A.33 K (10a.).'
      : 'Conceder la suspensión provisional del acto reclamado en los términos precisados.'}
    IV. Requerir a las autoridades responsables la rendición de su informe justificado.
    V. En su oportunidad, celebrar la audiencia constitucional y conceder el amparo y protección de la Justicia Federal al quejoso, para el efecto de que el IMSS proporcione de forma inmediata, continua e incondicional la atención médica requerida.

11. **CIERRE:**
    "PROTESTO LO NECESARIO."
    "A la fecha de su presentación."
    ${nombreEstado}, [fecha actual]
    Firma del quejoso o su representante legal.

════════════════════════════════════════════════════
REGLAS ESTRICTAS
════════════════════════════════════════════════════
- Fundamentar en: Ley de Amparo (Arts. 1, 5, 74, 77, 107, 108, 114, 125, 126, 128); Art. 4° CPEUM; Ley del Seguro Social
- El IMSS es organismo descentralizado del Estado — tiene carácter de AUTORIDAD para efectos del amparo
- Cada concepto de violación DEBE usar el método tripartita de 4 secciones
- TESIS OBLIGATORIA CUANDO HAY URGENCIA: Citar textualmente la Tesis I.18o.A.33 K (10a.), Décimo Octavo Tribunal Colegiado en Materia Administrativa del Primer Circuito, Gaceta del Semanario Judicial de la Federación, Libro 68, Julio 2019, Tomo III, página 2160, registro 2020283
- REGLA ANTI-INVENCIÓN: Para otras tesis no conocidas con certeza, describir el criterio jurídico sin inventar número de registro ni rubro. Di: "Conforme al criterio de la Primera Sala de la SCJN en el sentido de que..."
- No inventar datos no proporcionados. Usar [DATO PENDIENTE: descripción] donde falte información
- El documento debe estar listo para firmar y presentar ante el Juzgado de Distrito
- Extensión esperada: 15 a 25 páginas
- Usar español jurídico mexicano formal
${esUrgente ? '- PRIORIDAD MÁXIMA: La sección de suspensión es el corazón de este amparo — redactarla con la mayor fuerza argumentativa posible, citando textualmente la tesis I.18o.A.33 K y haciendo explícitos los efectos específicos que debe ordenar el juez.' : ''}`;
}
