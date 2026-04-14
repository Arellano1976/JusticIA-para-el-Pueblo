// Formulario: Contestación de demanda civil

import type { CampoFormulario } from '@/types/formulario';

export const formularioContestacionDemanda: CampoFormulario[] = [
  {
    id: 'nombre_demandado',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Tú eres a quien demandaron. Escribe tu nombre tal como aparece en tu identificación oficial.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Pérez Martínez',
  },
  {
    id: 'nombre_actor',
    pregunta: '¿Cómo se llama la persona que te demandó?',
    textoAyuda:
      'Busca el nombre en la demanda que te entregaron. Generalmente aparece al inicio.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María López García',
  },
  {
    id: 'numero_expediente',
    pregunta: '¿Cuál es el número de expediente?',
    textoAyuda:
      'Este número aparece en el documento que te entregaron. Puede verse así: 123/2026 o EXP-2026-456.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: 123/2026',
  },
  {
    id: 'juzgado',
    pregunta: '¿En qué juzgado te demandaron?',
    textoAyuda:
      'El nombre del juzgado aparece en la notificación. Por ejemplo: "Juzgado Tercero Civil de Guadalajara".',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juzgado Tercero Civil del Distrito Judicial de Guadalajara',
  },
  {
    id: 'tipo_juicio',
    pregunta: '¿Qué tipo de juicio es?',
    textoAyuda:
      'Busca en la demanda qué tipo de juicio te pusieron. Si no estás seguro(a), selecciona "No sé".',
    tipo: 'select',
    requerido: false,
    opciones: [
      { valor: 'ordinario_civil', etiqueta: 'Juicio ordinario civil' },
      { valor: 'ejecutivo_mercantil', etiqueta: 'Juicio ejecutivo mercantil (deuda, pagaré)' },
      { valor: 'arrendamiento', etiqueta: 'Juicio por renta o arrendamiento' },
      { valor: 'cobro_pesos', etiqueta: 'Cobro de pesos (me cobran dinero)' },
      { valor: 'otro', etiqueta: 'Otro tipo de juicio' },
      { valor: 'no_se', etiqueta: 'No sé qué tipo es' },
    ],
  },
  {
    id: 'hechos_demanda',
    pregunta: '¿Qué dice la demanda? Resume los puntos principales.',
    textoAyuda:
      'Escribe un resumen de lo que dice la persona que te demandó. ¿Qué te está pidiendo? ¿Qué dice que pasó? No necesitas copiar todo, solo los puntos importantes.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Me demandan por el pago de un pagaré por $100,000 pesos que firmé hace 2 años. Dicen que no he pagado nada y quieren que el juez me obligue a pagar más intereses.',
  },
  {
    id: 'contestacion_hechos',
    pregunta: '¿Qué dices tú sobre lo que dicen? ¿Es cierto o es falso?',
    textoAyuda:
      'Explica tu versión. ¿Lo que dice la demanda es verdad, es mentira, o hay partes que son ciertas y partes que no? Cuéntanos con tus propias palabras.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Sí firmé el pagaré, pero ya pagué $60,000 pesos en abonos. Tengo los recibos. Además, los intereses que cobran son demasiado altos y no son los que acordamos.',
  },
  {
    id: 'excepciones',
    pregunta: '¿Tienes alguna razón por la que no deberías pagar o perder el juicio?',
    textoAyuda:
      'Piensa si hay algo que te proteja: ¿ya pasó mucho tiempo? ¿ya pagaste? ¿la demanda tiene errores? ¿la persona no tiene derecho a demandarte? Si no estás seguro(a), escribe "No sé".',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Ya pagué gran parte de la deuda / La deuda ya tiene más de 10 años / El pagaré tiene errores',
  },
  {
    id: 'reconvencion',
    pregunta: '¿Quieres demandar tú también a la otra persona? (contrademanda)',
    textoAyuda:
      'Si la otra persona te debe algo o te hizo algún daño, puedes aprovechando este juicio para pedirle algo al juez. Si no quieres contrademandar, escribe "No".',
    tipo: 'textarea',
    requerido: false,
    placeholder: 'Ejemplo: Sí, quiero que me pague los daños que me causó / No',
  },
  {
    id: 'pruebas_disponibles',
    pregunta: '¿Qué pruebas tienes para defenderte?',
    textoAyuda:
      'Describe qué documentos, recibos, mensajes, testigos o cualquier otra prueba tienes.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Tengo recibos de los pagos que hice, estados de cuenta bancarios, y mensajes de WhatsApp donde me dice que ya está pagado',
  },
  {
    id: 'telefono',
    pregunta: '¿Cuál es tu número de teléfono?',
    textoAyuda: 'Un número donde podamos contactarte.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 55 1234 5678',
  },
  {
    id: 'email',
    pregunta: '¿Cuál es tu correo electrónico?',
    textoAyuda: 'Te enviaremos tu documento a este correo.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: juan.perez@gmail.com',
  },
];
