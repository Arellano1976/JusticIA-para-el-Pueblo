// Formulario: Contestación de Demanda

import type { CampoFormulario } from '@/types/formulario';

export const formularioContestacionDemanda: CampoFormulario[] = [
  {
    id: 'nombre_demandado',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu identificación oficial (INE o pasaporte). Incluye tus dos apellidos.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Carlos García López',
  },
  {
    id: 'nombre_actor',
    pregunta: '¿Cuál es el nombre completo de quién te demandó?',
    textoAyuda:
      'Escribe el nombre completo de la persona o empresa que te está demandando.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Empresa Comercial S.A. de C.V.',
  },
  {
    id: 'numero_expediente',
    pregunta: '¿Cuál es el número del expediente de la demanda?',
    textoAyuda:
      'Busca este número en la demanda que recibiste. Generalmente aparece en la primera página, por ejemplo: "Expediente 2025/0001234".',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: 2025/0001234',
  },
  {
    id: 'juzgado',
    pregunta: '¿En qué juzgado está radicado el caso?',
    textoAyuda:
      'Escribe el nombre completo del juzgado. Por ejemplo: "Juzgado Civil No. 5 de la Ciudad de México" o "Juzgado Familiar No. 2 de Guadalajara".',
    tipo: 'textarea',
    requerido: true,
    placeholder: 'Ejemplo: Juzgado Civil No. 5 de la Primera Instancia en Materia Civil del Distrito Judicial de...',
  },
  {
    id: 'tipo_demanda',
    pregunta: '¿Qué tipo de demanda es?',
    textoAyuda:
      'Selecciona el tipo que mejor describe tu caso. Puedes encontrar esto en la demanda que recibiste.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'civil', etiqueta: 'Civil (dinero, propiedad, contratos, etc.)' },
      { valor: 'mercantil', etiqueta: 'Mercantil (negocios, empresas, comercio)' },
      { valor: 'familiar', etiqueta: 'Familiar (divorcio, custodia, herencia, etc.)' },
    ],
  },
  {
    id: 'hechos_contestados',
    pregunta: '¿Cuáles de los hechos que mencionó el demandante no son verdaderos o no estás de acuerdo?',
    textoAyuda:
      'Escribe los hechos que niegas o impugnas. Sé específico y claro. Por ejemplo: "No es verdad que no pagué, le hice una transferencia el 15 de enero".',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: No es verdad que no pagué las cantidades que menciona. Le pagué $5,000 el 15 de enero como se puede ver en el comprobante. Además, yo nunca me comprometí a pagar por servicio de...',
  },
  {
    id: 'excepciones',
    pregunta: '¿Hay razones legales por las que la demanda debería ser rechazada?',
    textoAyuda:
      'Escribe si hay problemas con la demanda misma (por ejemplo: está mal dirigida, se pasó el tiempo para presentarla, faltan documentos, etc.). Si no hay excepciones, escribe "No aplica".',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Esta demanda debería ser rechazada porque pasaron más de 4 años desde que ocurrieron los hechos y la ley solo permite demandar dentro de 4 años. / El demandante no me notificó correctamente. / No aplica.',
  },
  {
    id: 'pruebas',
    pregunta: '¿Qué pruebas tienes para apoyar tu contestación?',
    textoAyuda:
      'Describe las pruebas que demuestren que tienes razón: documentos, recibos, testigos, correos, etc. No tienes que enviarlas ahora, solo describe qué tienes.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Tengo comprobantes de pago (transferencias bancarias), correos electrónicos de mi defensa, dos testigos que estaban presentes, facturas de mi empresa que muestran...',
  },
  {
    id: 'domicilio_demandado',
    pregunta: '¿Cuál es tu dirección completa?',
    textoAyuda:
      'Escribe tu domicilio donde te notificarán los resultados del proceso: calle, número, colonia, ciudad, estado y código postal.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Calle Revolución #123, Apto. 4B, Col. San Rafael, México, CDMX, CP 06470',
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
    placeholder: 'Ejemplo: carlos.garcia@gmail.com',
  },
];
