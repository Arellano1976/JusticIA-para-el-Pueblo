// Formulario: Guarda y custodia de menores

import type { CampoFormulario } from '@/types/formulario';

export const formularioGuardaCustodia: CampoFormulario[] = [
  {
    id: 'nombre_promovente',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre como aparece en tu identificación oficial. Tú serás quien pida la custodia.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María López García',
  },
  {
    id: 'nombre_demandado',
    pregunta: '¿Cuál es el nombre del otro padre o madre de tus hijos?',
    textoAyuda:
      'Escribe el nombre completo de la otra persona que tiene derechos sobre tus hijos.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Pérez Martínez',
  },
  {
    id: 'relacion',
    pregunta: '¿Cuál es tu relación con esa persona?',
    textoAyuda: 'Selecciona cómo se relacionan.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'exconyuge', etiqueta: 'Es mi ex esposo(a)' },
      { valor: 'concubino', etiqueta: 'Es mi ex pareja (vivimos juntos sin casarnos)' },
      { valor: 'padre_madre', etiqueta: 'Es el padre/madre de mis hijos (nunca vivimos juntos)' },
    ],
  },
  {
    id: 'hijos',
    pregunta: '¿Cómo se llaman tus hijos y cuántos años tienen?',
    textoAyuda:
      'Escribe el nombre completo y la edad de cada hijo menor de 18 años.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo:\n- Sofía Pérez López, 8 años\n- Diego Pérez López, 5 años',
  },
  {
    id: 'situacion_actual',
    pregunta: '¿Con quién viven tus hijos actualmente?',
    textoAyuda:
      'Cuéntanos la situación actual: ¿viven contigo, con el otro padre/madre, con abuelos, o están separados?',
    tipo: 'textarea',
    requerido: true,
    placeholder: 'Ejemplo: Viven conmigo desde que nos separamos hace 6 meses',
  },
  {
    id: 'domicilio_promovente',
    pregunta: '¿Cuál es tu dirección completa?',
    textoAyuda: 'Donde vives actualmente con o sin tus hijos.',
    tipo: 'textarea',
    requerido: true,
    placeholder: 'Calle, número, colonia, municipio, estado, CP',
  },
  {
    id: 'domicilio_demandado',
    pregunta: '¿Dónde vive el otro padre o madre?',
    textoAyuda: 'Si no sabes la dirección exacta, pon la última que le conozcas.',
    tipo: 'textarea',
    requerido: true,
    placeholder: 'Calle, número, colonia, municipio, estado, CP',
  },
  {
    id: 'motivos',
    pregunta: '¿Por qué quieres tener la custodia de tus hijos?',
    textoAyuda:
      'Explica por qué tú eres la mejor opción para tus hijos: estabilidad, tiempo, cariño, seguridad. Si el otro padre/madre no cuida bien a los niños, explica por qué.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Yo siempre he sido quien los cuida, los lleva a la escuela y al doctor. Su papá casi no los ve y cuando los tiene no les da de comer bien.',
  },
  {
    id: 'riesgos',
    pregunta: '¿El otro padre/madre representa algún riesgo para tus hijos?',
    textoAyuda:
      'Si hay violencia, adicciones, abandono, negligencia o cualquier situación que ponga en peligro a tus hijos, descríbela. Si no hay riesgos, escribe "No hay riesgos".',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Tiene problemas de alcohol y cuando toma les grita a los niños / No hay riesgos',
  },
  {
    id: 'regimen_convivencias',
    pregunta: '¿Cómo propones que el otro padre/madre conviva con los hijos?',
    textoAyuda:
      'El juez generalmente permite que el otro padre/madre vea a los niños. Propón un horario: fines de semana alternados, vacaciones, días festivos, etc.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Que los vea cada 15 días el sábado de 10am a 6pm, y en vacaciones de verano una semana completa',
  },
  {
    id: 'pension_alimenticia',
    pregunta: '¿También quieres pedir pensión alimenticia?',
    textoAyuda:
      'Además de la custodia, puedes pedir que el otro padre/madre pague una pensión para los gastos de los hijos.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'si', etiqueta: 'Sí, también quiero pedir pensión alimenticia' },
      { valor: 'no', etiqueta: 'No, solo quiero la custodia' },
      { valor: 'ya_tiene', etiqueta: 'Ya hay una pensión establecida' },
    ],
  },
  {
    id: 'hechos',
    pregunta: 'Cuéntanos la historia completa. ¿Qué pasó?',
    textoAyuda:
      'Cuenta desde el principio: cómo era la relación, cuándo se separaron, qué pasó con los hijos, por qué necesitas la custodia legal. Usa tus propias palabras.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Nos separamos en enero de 2025. Desde entonces los niños viven conmigo. Su papá no los busca y cuando los ve los regresa sucios y sin comer...',
  },
  {
    id: 'telefono',
    pregunta: '¿Cuál es tu número de teléfono?',
    textoAyuda: 'Un número donde podamos contactarte.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 33 1234 5678',
  },
  {
    id: 'email',
    pregunta: '¿Cuál es tu correo electrónico?',
    textoAyuda: 'Te enviaremos tu documento a este correo.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: maria.lopez@gmail.com',
  },
];
