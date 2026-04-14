// Formulario: Querella (delito perseguible a petición de parte)

import type { CampoFormulario } from '@/types/formulario';

export const formularioQuerella: CampoFormulario[] = [
  {
    id: 'nombre_querellante',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu identificación oficial. En la querella, tú eres la persona ofendida por el delito.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María López García',
  },
  {
    id: 'nombre_querellado',
    pregunta: '¿Cómo se llama la persona que te hizo daño?',
    textoAyuda:
      'En la querella necesitas saber quién fue. Escribe el nombre completo de la persona contra quien te quejas.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Pérez Martínez',
  },
  {
    id: 'tipo_delito',
    pregunta: '¿Qué te hicieron?',
    textoAyuda:
      'La querella es para delitos donde solo tú puedes pedir que investiguen. Selecciona lo que mejor describe tu caso.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'amenazas', etiqueta: 'Me amenazaron' },
      { valor: 'fraude', etiqueta: 'Me engañaron para quitarme dinero (fraude)' },
      { valor: 'abuso_confianza', etiqueta: 'Se quedó con algo que le presté o confié (abuso de confianza)' },
      { valor: 'dano_propiedad', etiqueta: 'Dañaron algo mío a propósito (daño en propiedad)' },
      { valor: 'difamacion', etiqueta: 'Dijeron cosas falsas sobre mí que me afectaron (difamación)' },
      { valor: 'hostigamiento', etiqueta: 'Me acosan o molestan constantemente (hostigamiento)' },
      { valor: 'robo_familiar', etiqueta: 'Un familiar me robó' },
      { valor: 'otro', etiqueta: 'Otro delito que se persigue por querella' },
    ],
  },
  {
    id: 'fecha_hechos',
    pregunta: '¿Cuándo pasó?',
    textoAyuda:
      'Pon la fecha en que ocurrieron los hechos. Si pasó en varios momentos, pon la fecha más reciente.',
    tipo: 'fecha',
    requerido: true,
  },
  {
    id: 'hora_aproximada',
    pregunta: '¿A qué hora aproximadamente pasó?',
    textoAyuda:
      'Si no recuerdas la hora exacta, escribe una aproximación.',
    tipo: 'texto',
    requerido: false,
    placeholder: 'Ejemplo: Como a las 2 de la tarde',
  },
  {
    id: 'lugar_hechos',
    pregunta: '¿Dónde pasó?',
    textoAyuda:
      'Escribe la dirección o describe el lugar donde ocurrieron los hechos.',
    tipo: 'textarea',
    requerido: true,
    placeholder: 'Ejemplo: En la oficina de la empresa X, ubicada en Av. Reforma 500, CDMX',
  },
  {
    id: 'narracion_hechos',
    pregunta: 'Cuéntanos con tus palabras qué fue lo que pasó.',
    textoAyuda:
      'Escribe todo lo que recuerdes en orden. Cuenta la historia desde el principio. No uses palabras legales, solo di qué pasó.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Le presté $50,000 a mi vecino Juan para que pusiera un negocio. Quedamos en que me lo pagaría en 3 meses. Ya pasaron 8 meses y no me ha pagado nada. Le he pedido el dinero varias veces y siempre me da excusas...',
  },
  {
    id: 'testigos',
    pregunta: '¿Alguien más sabe lo que pasó?',
    textoAyuda:
      'Si hay personas que fueron testigos o saben del caso, escribe sus nombres.',
    tipo: 'textarea',
    requerido: false,
    placeholder: 'Ejemplo: Mi esposa estaba presente cuando le presté el dinero / No hubo testigos',
  },
  {
    id: 'evidencias',
    pregunta: '¿Tienes pruebas? (contratos, mensajes, recibos, fotos, videos)',
    textoAyuda:
      'Describe qué pruebas tienes. Estas fortalecen mucho tu querella.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Tengo el pagaré firmado, capturas de WhatsApp donde acepta la deuda, y transferencias bancarias',
  },
  {
    id: 'lesiones',
    pregunta: '¿Sufriste algún daño físico, económico o emocional?',
    textoAyuda:
      'Describe cómo te afectó lo que pasó: pérdida de dinero, daño a tu salud, angustia, etc.',
    tipo: 'textarea',
    requerido: false,
    placeholder: 'Ejemplo: Perdí $50,000 que necesitaba para pagar la escuela de mis hijos',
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
    placeholder: 'Ejemplo: maria.lopez@gmail.com',
  },
];
