// Formulario: Querella

import type { CampoFormulario } from '@/types/formulario';

export const formularioQuerella: CampoFormulario[] = [
  {
    id: 'nombre_querellante',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu identificación oficial (INE o pasaporte). Incluye tus dos apellidos.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María López García',
  },
  {
    id: 'nombre_imputado',
    pregunta: '¿Cuál es el nombre completo de la persona acusada?',
    textoAyuda:
      'Escribe el nombre completo de quién estás querellándote. Si no sabes su nombre exacto, describe cómo se ve o dónde vive.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Pérez Martínez',
  },
  {
    id: 'tipo_delito',
    pregunta: '¿Qué tipo de delito cometió?',
    textoAyuda:
      'Selecciona el tipo de delito que mejor describe lo que pasó. Si no estás seguro(a), elige la opción más parecida.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'amenazas', etiqueta: 'Me amenazó' },
      { valor: 'fraude', etiqueta: 'Me engañó para quitarme dinero o bienes (fraude)' },
      { valor: 'abuso_confianza', etiqueta: 'Abuso de confianza (se quedó con algo que le presté)' },
      { valor: 'daño_propiedad', etiqueta: 'Dañó mis cosas o propiedad' },
      { valor: 'lesiones_leves', etiqueta: 'Me causó lesiones leves' },
      { valor: 'otro', etiqueta: 'Otro delito' },
    ],
  },
  {
    id: 'fecha_hechos',
    pregunta: '¿Cuándo ocurrieron los hechos?',
    textoAyuda:
      'Pon la fecha en que pasaron los hechos. Si no recuerdas el día exacto, pon una fecha aproximada.',
    tipo: 'fecha',
    requerido: true,
    placeholder: 'Ejemplo: 2025-03-15',
  },
  {
    id: 'lugar_hechos',
    pregunta: '¿Dónde pasó?',
    textoAyuda:
      'Escribe la dirección lo más completa posible: calle, número, colonia, ciudad y estado. Si no sabes la dirección exacta, describe el lugar.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Calle Hidalgo #45, Col. Centro, Guadalajara, Jalisco / En la tienda de Don Pedro en la esquina',
  },
  {
    id: 'narracion_hechos',
    pregunta: 'Cuéntanos con tus palabras qué fue lo que pasó.',
    textoAyuda:
      'Escribe todo lo que recuerdes: qué pasó primero, qué pasó después, quién estaba, qué dijeron. No te preocupes por usar palabras legales, solo cuenta tu historia.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: El viernes 15 de marzo, Juan me llamó por teléfono y me amenazó diciendo que si no le pagaba, me iba a hacer daño a mi familia. Me dijo que tenía hasta el domingo para conseguir el dinero...',
  },
  {
    id: 'testigos',
    pregunta: '¿Alguien más vio o supo lo que pasó?',
    textoAyuda:
      'Si hubo personas que vieron o saben de los hechos, escribe sus nombres. Si no sabes sus nombres, descríbelos. Si no hubo testigos, escribe "No hubo testigos".',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Mi hermana Luisa estaba presente cuando pasó / Mi vecino lo vio todo / No hubo testigos',
  },
  {
    id: 'pruebas',
    pregunta: '¿Tienes pruebas de lo que pasó? (fotos, videos, mensajes, grabaciones, etc.)',
    textoAyuda:
      'Describe qué pruebas tienes que demuestren lo que te acusa. No tienes que subirlas ahora, solo dinos qué tienes.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Tengo mensajes de WhatsApp donde me amenaza / Grabé una llamada telefónica / Testigos que pueden declarar',
  },
  {
    id: 'domicilio_querellante',
    pregunta: '¿Cuál es tu dirección completa?',
    textoAyuda:
      'Escribe tu domicilio: calle, número, colonia, ciudad y estado. Esto es donde te notificarán los resultados.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Avenida Paseo de la Reforma #505, Col. Cuauhtémoc, México, CDMX, CP 06500',
  },
  {
    id: 'telefono',
    pregunta: '¿Cuál es tu número de teléfono?',
    textoAyuda:
      'Pon un número donde te podamos contactar. De preferencia un celular con WhatsApp.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 55 1234 5678',
  },
  {
    id: 'email',
    pregunta: '¿Cuál es tu correo electrónico?',
    textoAyuda:
      'Te enviaremos tu documento terminado a este correo. Asegúrate de que esté bien escrito.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: maria.lopez@gmail.com',
  },
];
