// Formulario: Amparo Indirecto en Materia Penal (Órdenes de Aprehensión)

import type { CampoFormulario } from '@/types/formulario';

export const formularioAmparoIndirectoPenal: CampoFormulario[] = [
  {
    id: 'nombre_defensor',
    pregunta: '¿Quién promueve el amparo? (nombre del defensor o del quejoso si va sin abogado)',
    textoAyuda:
      'Si eres abogado y lo presentas a nombre de tu cliente, escribe TU nombre completo con tu número de cédula. Si el quejoso lo presenta por sí mismo (sin abogado), escribe el nombre del quejoso.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Lic. Arturo Arellano Sandoval, Cédula Prof. 5399015',
  },
  {
    id: 'nombre_quejoso',
    pregunta: '¿Cuál es el nombre completo del quejoso (la persona que sufrió el acto)?',
    textoAyuda:
      'Si el quejoso es el mismo que promueve (sin abogado), repite el mismo nombre. Si son varios quejosos, ponlos todos separados por coma.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Fernando López García',
  },
  {
    id: 'autoridades_responsables',
    pregunta: '¿Cuáles son las autoridades responsables?',
    textoAyuda:
      'Escribe el nombre completo de la autoridad o autoridades que intervienen en el acto que reclamas. Puedes poner varias, una por línea (hasta 50). Incluye al juez que giró la orden y al Ministerio Público que la solicitó.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo:\n1. Juzgado Séptimo Especializado en Control, Enjuiciamiento, Justicia Integral para Adolescentes, Adscritos al Centro de Justicia Penal del Primer Distrito Judicial en Tonalá.\n2. Agente del Ministerio Público adscrito a la Fiscalía Regional de Tonalá.\n3. Director del Centro de Reinserción Social del Estado.',
  },
  {
    id: 'antecedentes',
    pregunta: '¿Qué pasó? Cuéntanos los hechos',
    textoAyuda:
      'Describe cómo te enteraste de la orden de aprehensión y las circunstancias. Si no sabes qué escribir, puedes dejar el texto que aparece y solo modificar los datos que apliquen a tu caso.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'El día de ayer personal de la Fiscalía del Estado acudieron a mi domicilio, como no me encontraba se entrevistaron con (mi mamá, papá, esposa, etc.) y le comentaron que tenían una orden para privarme de mi libertad, sin especificar el número de la carpeta o expediente, por lo que comentaron que posteriormente acudirían a detenerme.',
    valorPredefinido:
      'El día de ayer personal de la Fiscalía del Estado acudieron a mi domicilio, como no me encontraba se entrevistaron con un familiar y le comentaron que tenían una orden para privarme de mi libertad, sin especificar el número de la carpeta o expediente, por lo que comentaron que posteriormente acudirían a detenerme.',
  },
  {
    id: 'numero_causa_penal',
    pregunta: '¿Cuál es el número de la causa penal o carpeta de investigación?',
    textoAyuda:
      'Si lo sabes, escríbelo. Si no lo tienes, escribe "No lo tengo" — es normal no tenerlo cuando apenas te enteraste de la orden.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: 123/2025 o "No lo tengo"',
  },
  {
    id: 'domicilio_quejoso',
    pregunta: '¿Cuál es tu dirección completa para recibir notificaciones?',
    textoAyuda:
      'Escribe tu domicilio donde te notificarán los resultados del amparo: calle, número, colonia, ciudad, estado y código postal.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Avenida Principal #789, Col. Benito Juárez, Guadalajara, Jalisco, CP 44100',
  },
  {
    id: 'telefono',
    pregunta: '¿Cuál es tu número de teléfono?',
    textoAyuda:
      'Pon un número donde te podamos contactar. De preferencia un celular con WhatsApp.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 33 1234 5678',
  },
  {
    id: 'email',
    pregunta: '¿Cuál es tu correo electrónico?',
    textoAyuda:
      'Te enviaremos tu documento terminado a este correo. Asegúrate de que esté bien escrito.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: fernando.lopez@gmail.com',
  },
];
