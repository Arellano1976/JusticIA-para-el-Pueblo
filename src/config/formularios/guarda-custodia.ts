// Formulario: Guarda y custodia de hijos
// Versión simplificada (12 preguntas conceptuales) optimizada para reducir
// la fricción del usuario. El relato libre del campo "hechos" alimenta
// directamente al skill-generador-juridico para construir el capítulo de
// hechos. Los disparadores legales (violencia, adicciones, riesgo) se
// mantienen como pregunta independiente porque son determinantes para el
// tipo de custodia y para invocar el interés superior del niño/niña.
//
// Nota terminológica: no se usa la palabra "menor". En su lugar se utiliza
// "niño / niña", "hijos e hijas" o "infantes".

import type { CampoFormulario } from '@/types/formulario';

export const formularioGuardaCustodia: CampoFormulario[] = [
  // 1. Datos del promovente
  {
    id: 'datos_promovente',
    pregunta: 'Cuéntanos sobre ti',
    textoAyuda:
      'Escribe tu nombre completo como aparece en tu INE, tu edad, tu ocupación y si eres la madre o el padre de los niños y niñas. Sé breve.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: María López García, 34 años, trabajo como enfermera. Soy la madre de los niños.',
  },

  // 2. Datos del demandado
  {
    id: 'datos_demandado',
    pregunta: 'Cuéntanos sobre la otra parte',
    textoAyuda:
      'Escribe el nombre completo de la persona contra quien promueves, su domicilio (o el último que le conozcas o lugar donde se le pueda localizar) y a qué se dedica.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Juan Pérez Martínez. Vive en Av. Juárez 456, Col. Roma, Guadalajara. Trabaja como chofer de Uber.',
  },

  // 3. Relación entre las partes
  {
    id: 'relacion',
    pregunta: '¿Cuál es tu relación con esa persona y desde cuándo están separados?',
    textoAyuda:
      'Selecciona cómo se relacionan. Más abajo te pediremos la fecha aproximada de separación dentro del relato.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'casados', etiqueta: 'Estamos casados pero separados' },
      { valor: 'exconyuge', etiqueta: 'Ya estamos divorciados' },
      { valor: 'concubino', etiqueta: 'Fuimos pareja en unión libre' },
      { valor: 'padre_madre', etiqueta: 'Es el padre/madre de mis hijos (nunca vivimos juntos)' },
    ],
  },

  // 4. Datos de los niños y niñas
  {
    id: 'hijos',
    pregunta: '¿Cómo se llaman tus hijos e hijas y cuántos años tienen?',
    textoAyuda:
      'Escribe el nombre completo, fecha de nacimiento, escuela y grado de cada niño o niña. Si alguno tiene una condición médica o necesidad especial, menciónala.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo:\n- Sofía Pérez López, 8 años, nacida el 12/03/2017, 3° de primaria en la Escuela Benito Juárez.\n- Diego Pérez López, 5 años, nacido el 02/06/2020, 2° de kínder.',
  },

  // 5. Situación actual
  {
    id: 'situacion_actual',
    pregunta: '¿Con quién viven actualmente y cómo es la convivencia con el otro padre o madre?',
    textoAyuda:
      'Dinos con quién viven los niños y niñas ahora, desde cuándo, y cómo ha sido el trato con el otro progenitor (cordial, esporádico, conflictivo, nulo).',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Viven conmigo desde marzo de 2025. Su papá los ve cada quince días pero a veces los regresa tarde y sin avisar.',
  },

  // 6. Tipo de custodia solicitada
  {
    id: 'tipo_custodia',
    pregunta: '¿Qué tipo de custodia quieres pedir?',
    textoAyuda:
      'Indícale al juez cómo quieres que se organice la custodia. Después podrás describir el régimen de visitas que propones.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'exclusiva', etiqueta: 'Custodia exclusiva (que vivan conmigo de tiempo completo)' },
      { valor: 'compartida', etiqueta: 'Custodia compartida (tiempo dividido entre ambos)' },
      { valor: 'provisional_urgente', etiqueta: 'Custodia provisional urgente (hay un riesgo inmediato)' },
    ],
  },

  // 7. Régimen de convivencia propuesto
  {
    id: 'regimen_convivencias',
    pregunta: '¿Qué régimen de convivencia propones para el otro padre o madre?',
    textoAyuda:
      'El juez generalmente permitirá que el otro padre o madre conviva con los niños y niñas. Propón un horario claro (fines de semana alternados, vacaciones, días festivos) y si debe ser libre o supervisado.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Que los vea cada quince días el sábado de 10am a 6pm. Vacaciones de verano una semana con cada uno. Visitas supervisadas mientras dure el problema de alcohol.',
  },

  // 8. Hechos — relato libre (núcleo del documento)
  {
    id: 'hechos',
    pregunta: 'Cuéntanos con tus propias palabras qué ha pasado y por qué pides la custodia',
    textoAyuda:
      'Este es el campo más importante. Cuenta tu historia: cómo era la relación, cuándo y por qué se separaron, cómo has cuidado tú a los niños y niñas, qué ha hecho o dejado de hacer el otro progenitor, y cualquier cosa que el juez deba conocer. Usa tus propias palabras, no te preocupes por términos legales.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Nos casamos en 2015 y tuvimos a Sofía en 2017 y a Diego en 2020. Desde 2024 mi esposo empezó a tomar mucho y discutíamos delante de los niños. En marzo de 2025 me fui de la casa con los niños y nos fuimos a vivir con mi mamá. Desde entonces yo los cuido, los llevo a la escuela, al doctor y a sus clases. Su papá los ve cada quince días pero los regresa tarde y a veces oliendo a alcohol...',
  },

  // 9. Disparadores legales graves
  {
    id: 'situaciones_graves',
    pregunta: '¿Existe alguna situación grave que el juez deba considerar?',
    textoAyuda:
      'Marca todas las situaciones que apliquen. Si ninguna aplica, escribe "Ninguna". Estas situaciones son determinantes para que el juez resuelva con base en el interés superior del niño o niña.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Violencia familiar contra mí (hay denuncia con folio FGE/JAL/2025/1234). El padre tiene problema de alcoholismo. No ha aportado dinero desde hace 6 meses. Vive en otro estado (Sonora) desde enero de 2026.',
  },

  // 10. Capacidad económica y de cuidado
  {
    id: 'capacidad',
    pregunta: 'Cuéntanos sobre tu capacidad para cuidar a tus hijos e hijas',
    textoAyuda:
      'Tu ingreso mensual aproximado, si tu vivienda es propia, rentada o prestada, tu horario de trabajo y con qué apoyo familiar cuentas (abuelos, hermanas, guardería) para los cuidados diarios.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Gano $15,000 al mes como enfermera. Vivo en casa rentada de 3 recámaras, los niños tienen su cuarto propio. Trabajo turno matutino de 7am a 3pm. Mi mamá los recoge de la escuela y los cuida hasta que llego.',
  },

  // 11. Pensión alimenticia vinculada
  {
    id: 'pension_alimenticia',
    pregunta: '¿Quieres pedir también pensión alimenticia en este mismo escrito?',
    textoAyuda:
      'Junto con la custodia puedes solicitar que el otro padre o madre aporte dinero para gastos de comida, escuela y salud de los niños y niñas.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'si', etiqueta: 'Sí, también quiero pedir pensión alimenticia' },
      { valor: 'no', etiqueta: 'No, solo quiero la custodia' },
      { valor: 'ya_tiene', etiqueta: 'Ya hay una pensión establecida' },
    ],
  },

  // 12. Pruebas disponibles
  {
    id: 'pruebas',
    pregunta: '¿Con qué pruebas o documentos cuentas?',
    textoAyuda:
      'Enumera todo lo que tengas a la mano: actas de nacimiento, acta de matrimonio, constancias de estudios, comprobantes de domicilio e ingresos, fotografías, chats o mensajes, denuncias previas, certificados médicos o psicológicos. Indica también si tienes testigos.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Tengo actas de nacimiento de ambos hijos, acta de matrimonio, mis recibos de nómina del IMSS, constancias de estudios de la escuela, fotos de la convivencia, mensajes de WhatsApp donde su papá admite que no aporta. Mi mamá y mi vecina pueden ser testigos.',
  },

  // Datos de contacto (campos pequeños, agrupados como "Datos para notificaciones")
  {
    id: 'domicilio_promovente',
    pregunta: '¿Cuál es tu domicilio para oír y recibir notificaciones?',
    textoAyuda: 'Aquí te llegarán los avisos del juzgado. Puede ser tu casa o el despacho de un abogado de confianza.',
    tipo: 'textarea',
    requerido: true,
    placeholder: 'Calle, número, colonia, municipio, estado, CP',
  },
  {
    id: 'telefono',
    pregunta: '¿Cuál es tu número de teléfono?',
    textoAyuda: 'Un número donde podamos contactarte, de preferencia con WhatsApp.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 33 1234 5678',
  },
  {
    id: 'email',
    pregunta: '¿Cuál es tu correo electrónico?',
    textoAyuda: 'Te enviaremos tu documento terminado a este correo. Verifica que esté bien escrito.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: maria.lopez@gmail.com',
  },
];
