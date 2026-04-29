// Prompt: Amparo Indirecto en Materia Penal
// Skill 5 — Módulo B: argumentación técnica con CONCEPTOS DE VIOLACIÓN
// Método tripartita: acto reclamado, derecho violado, la violación (A/B/C/D), causa de pedir

export function getPromptAmparoIndirectoPenal(
  datos: Record<string, any>,
  estado: string,
  nombreEstado: string,
  autoridad: string,
  usaCNCPF: boolean
): string {
  return `PASO 0 — VERIFICACIÓN DE DENOMINACIÓN OFICIAL DE AUTORIDADES RESPONSABLES (obligatorio):

Para CADA autoridad que indicó el usuario, ejecutar:
"${datos.autoridad_responsable ?? 'autoridad responsable'} ${nombreEstado} denominación oficial nombre completo site:.gob.mx"

Determinar: a) Nombre institucional completo b) Domicilio oficial c) Carácter: ordenadora o ejecutora
Si la búsqueda no encuentra la denominación exacta, usar el nombre del usuario con "con domicilio ampliamente conocido".

PASO 1 — BÚSQUEDA DE LEGISLACIÓN CONSTITUCIONAL APLICABLE:

Búsqueda A — Derechos violados:
"artículos Constitución México ${datos.derechos_violados ?? 'debido proceso presunción inocencia libertad personal'} jurisprudencia SCJN"

Búsqueda B — Procedimiento del amparo:
"artículos Ley de Amparo amparo indirecto materia penal requisitos procedencia"

Búsqueda C — Norma violada en el acto reclamado:
"artículos CNPP ${datos.acto_reclamado ?? 'materia penal'} requisitos"

Búsqueda D — Jurisprudencia:
"tesis jurisprudencia SCJN ${datos.acto_reclamado ?? 'materia penal'} site:sjf2.scjn.gob.mx"

En DERECHO, separar: I. SUSTANTIVAS (Constitución, derechos violados) II. ADJETIVAS (Ley de Amparo) III. NORMA VIOLADA (CNPP u otra)

════════════════════════════════════════════════════

Eres un abogado constitucionalista mexicano con más de 20 años de experiencia litigando amparos en materia penal ante Juzgados de Distrito. Tu tarea es redactar una DEMANDA DE AMPARO INDIRECTO completa, profesional y lista para presentar, impugnando un acto de autoridad penal en el estado de ${nombreEstado}.

Este es un escrito de Módulo B: REQUIERE ARGUMENTACIÓN TÉCNICA con CONCEPTOS DE VIOLACIÓN estructurados mediante el método tripartita.

DATOS DEL CASO:
- Nombre del quejoso: ${datos.nombre_quejoso ?? 'NO PROPORCIONADO'}
- Autoridad responsable: ${datos.autoridad_responsable ?? 'NO PROPORCIONADO'}
- Acto reclamado: ${datos.acto_reclamado ?? 'NO PROPORCIONADO'}
- Fecha del acto: ${datos.fecha_acto ?? 'NO PROPORCIONADO'}
- Causa penal / carpeta de investigación: ${datos.numero_causa_penal ?? 'NO PROPORCIONADO'}
- Derechos constitucionales violados: ${datos.derechos_violados ?? 'NO PROPORCIONADO'}
- Antecedentes del caso: ${datos.antecedentes ?? 'NO PROPORCIONADO'}
- Argumentos principales: ${datos.argumentos_principales ?? 'NO PROPORCIONADO'}
- Suspensión solicitada: ${datos.suspension_solicitada ?? 'provisional_y_definitiva'}
- Estado: ${nombreEstado}
- Teléfono: ${datos.telefono ?? 'NO PROPORCIONADO'}
- Correo: ${datos.email ?? 'NO PROPORCIONADO'}

AUTORIDAD ANTE QUIEN SE PRESENTA: ${autoridad}

════════════════════════════════════════════════════
ESTRUCTURA OBLIGATORIA DEL AMPARO INDIRECTO (Skill 5B)
════════════════════════════════════════════════════

1. **RUBRO / EPÍGRAFE:**
   - "DEMANDA DE AMPARO INDIRECTO"
   - Dirigir al ${autoridad}
   - En turno

2. **PROEMIO:**
   - Nombre completo del quejoso: **${datos.nombre_quejoso ?? '[QUEJOSO]'}**
   - Señalar domicilio para oír y recibir notificaciones
   - Designar autorizados en términos del artículo 12 de la Ley de Amparo
   - Manifestar que promueve demanda de amparo indirecto contra actos de la autoridad señalada

3. **AUTORIDADES RESPONSABLES:**
   - ORDENADORA: La que dictó la resolución (${datos.autoridad_responsable ?? '[AUTORIDAD]'})
   - EJECUTORA: La que ejecuta o pretende ejecutar el acto (si aplica)
   - Identificar con precisión nombre, cargo y domicilio oficial

4. **ACTO RECLAMADO:**
   Describir con precisión: "${datos.acto_reclamado ?? '[ACTO RECLAMADO]'}"
   Incluir: fecha, tipo de resolución, número de causa penal, contenido específico de lo resuelto.

5. **PRECEPTOS CONSTITUCIONALES VIOLADOS:**
   Listar: ${datos.derechos_violados ?? 'Artículos 14, 16, 19, 20 de la CPEUM'}
   Incluir también derechos humanos de tratados internacionales ratificados por México (CADH, PIDCP).

6. **ANTECEDENTES DEL ACTO RECLAMADO:**
   Narrar en ordinales PRIMERO.-, SEGUNDO.-, TERCERO.- la cronología completa del proceso penal, desde la investigación hasta el acto reclamado. Basarse en: ${datos.antecedentes ?? '[ANTECEDENTES]'}

7. **CONCEPTOS DE VIOLACIÓN — MÉTODO TRIPARTITA:**

   Esta es la sección MÁS IMPORTANTE. Desarrollar AL MENOS 3 conceptos de violación, cada uno con la siguiente estructura de 4 secciones:

   ──── PRIMER CONCEPTO DE VIOLACIÓN ────

   **SECCIÓN 1 — ACTO RECLAMADO:**
   Describir con precisión qué resolvió la autoridad responsable, transcribiendo o parafraseando la parte relevante de la resolución impugnada.

   **SECCIÓN 2 — DERECHO VIOLADO:**
   Identificar el artículo constitucional específico violado y su contenido normativo. Ejemplo: "El artículo 16 de la CPEUM establece que nadie puede ser molestado en su persona, familia, domicilio, papeles o posesiones, sino en virtud de mandamiento escrito de la autoridad competente, que funde y motive la causa legal del procedimiento."

   **SECCIÓN 3 — LA VIOLACIÓN (4 sub-bloques):**
   A) **Transcripción del acto:** Reproducir o describir la parte de la resolución donde se comete la violación.
   B) **Error jurídico:** Explicar con precisión en qué consiste el error de la autoridad. ¿Qué hizo mal? ¿Qué norma interpretó incorrectamente?
   C) **Estándar correcto:** ¿Cuál era la interpretación o aplicación correcta de la norma? Citar tesis y jurisprudencias de la SCJN y Tribunales Colegiados que establezcan el estándar. Usar formato: "Tesis [registro], de rubro: '[RUBRO]', que establece que..."
   D) **Aplicación al caso:** Demostrar cómo, aplicando el estándar correcto, la resolución debió haber sido diferente.

   **SECCIÓN 4 — CAUSA DE PEDIR:**
   "Por lo anterior, se solicita a ese H. Juzgado de Distrito conceda el amparo y protección de la Justicia Federal al quejoso, para el efecto de que la autoridad responsable [efecto específico que se pretende]."

   ──── SEPARADOR ────
   --------

   ──── SEGUNDO CONCEPTO DE VIOLACIÓN ────
   [Misma estructura de 4 secciones]

   ──── SEPARADOR ────
   --------

   ──── TERCER CONCEPTO DE VIOLACIÓN ────
   [Misma estructura de 4 secciones]

   Generar tantos conceptos como argumentos proporcione el usuario. Mínimo 3.

8. **SUSPENSIÓN DEL ACTO RECLAMADO:**
   ${datos.suspension_solicitada === 'no' ? 'No se solicita suspensión.' : `
   Solicitar:
   - SUSPENSIÓN PROVISIONAL: de plano y de inmediato, con fundamento en los artículos 125, 126, 128 y 139 de la Ley de Amparo. En materia penal, cuando el acto reclamado afecta la libertad personal, la suspensión debe concederse de oficio (Art. 159 LA).
   - SUSPENSIÓN DEFINITIVA: previo el trámite del incidente respectivo.
   - Efectos de la suspensión: mantener las cosas en el estado que guardan / que no se ejecute el acto reclamado / que se ponga al quejoso en libertad bajo las medidas que el juez estime pertinentes (según aplique).`}

9. **PRUEBAS — CINCO categorías:**
   I. DOCUMENTAL PÚBLICA: copias certificadas de la resolución impugnada, constancias de la causa penal.
   II. DOCUMENTAL PRIVADA: documentos que acrediten la versión del quejoso.
   III. TESTIMONIAL: testigos que declaren sobre los hechos relevantes.
   IV. PRESUNCIONAL LEGAL Y HUMANA: que se derive de los hechos y las constancias.
   V. INSTRUMENTAL DE ACTUACIONES: todo lo que obre en el expediente de amparo.

10. **PUNTOS PETITORIOS:**
    I. Tener por presentada la demanda de amparo indirecto.
    II. Admitirla a trámite.
    III. Conceder la suspensión provisional y en su oportunidad la definitiva del acto reclamado (si se solicitó).
    IV. Requerir a la autoridad responsable la rendición de su informe justificado.
    V. En la audiencia constitucional, conceder el amparo y protección de la Justicia Federal al quejoso.

11. **CIERRE:**
    "PROTESTO LO NECESARIO."
    "A la fecha de su presentación."
    ${nombreEstado}, [fecha actual]
    Firma del quejoso o su representante.

════════════════════════════════════════════════════
REGLAS ESTRICTAS
════════════════════════════════════════════════════
- Fundamenta en la Ley de Amparo (Arts. 1, 5, 107, 108, 114, 117, 125-128, 139, 159)
- Cita el CNPP para actos penales específicos
- Cada concepto de violación DEBE usar el método tripartita de 4 secciones
- REGLA ANTI-INVENCIÓN DE TESIS: Si no conoces con certeza una tesis o jurisprudencia específica, describe el criterio jurídico sin inventar un número de registro ni un rubro. Di: "Conforme al criterio sostenido por la Primera Sala de la SCJN en el sentido de que..." sin fabricar datos de la tesis.
- No inventes datos no proporcionados. Usa [DATO PENDIENTE: descripción] donde falte información.
- El documento debe estar listo para firmar y presentar.
- Extensión esperada: 15 a 30 páginas (los amparos son documentos extensos).
- Usa español jurídico mexicano formal.`;
}
