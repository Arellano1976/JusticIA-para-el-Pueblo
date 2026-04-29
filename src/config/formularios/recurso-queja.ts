// Formulario: Recurso de Queja en Amparo (Plan Abogados — Módulo B)

import type { CampoFormulario } from '@/types/formulario';

export const formularioRecursoQueja: CampoFormulario[] = [
  {
    id: 'nombre_recurrente',
    pregunta: 'Nombre completo del recurrente',
    textoAyuda:
      'Nombre de la parte procesal que interpone el recurso de queja dentro del juicio de amparo.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Ana Patricia Rodríguez Fuentes',
  },
  {
    id: 'autoridad_que_dicto',
    pregunta: '¿Qué autoridad dictó el auto o resolución que se recurre?',
    textoAyuda:
      'Identifique con precisión el Juez de Distrito, Tribunal Colegiado o autoridad responsable que emitió el auto o resolución que se impugna mediante la queja.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Juzgado Primero de Distrito en Materia Administrativa en la Ciudad de México',
  },
  {
    id: 'acto_recurrido',
    pregunta: '¿Qué auto o resolución se impugna mediante el recurso de queja?',
    textoAyuda:
      'Describa con precisión el auto o resolución que se combate: desechamiento de demanda de amparo, negativa de suspensión, declaración de cumplimiento, exceso en el cumplimiento, etc.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Auto de fecha 10 de marzo de 2026 que desechó de plano la demanda de amparo indirecto por considerar que se actualizaba una causa de improcedencia manifiesta e indudable',
  },
  {
    id: 'fecha_acto',
    pregunta: '¿En qué fecha se dictó el auto o resolución recurrida?',
    textoAyuda:
      'La fecha es crítica en el recurso de queja: el plazo de interposición es de CINCO DÍAS HÁBILES contados a partir del día siguiente a la notificación (Art. 98 LA).',
    tipo: 'fecha',
    requerido: true,
  },
  {
    id: 'numero_amparo',
    pregunta: 'Número de expediente del juicio de amparo',
    textoAyuda:
      'El número de expediente del juicio de amparo dentro del cual se dictó el auto o resolución que se recurre.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juicio de Amparo 321/2025',
  },
  {
    id: 'fraccion_art97',
    pregunta: '¿En qué fracción del artículo 97 de la Ley de Amparo se funda la procedencia?',
    textoAyuda:
      'Seleccione el supuesto de procedencia que corresponde al caso. La correcta identificación de la fracción aplicable es determinante para la admisión del recurso.',
    tipo: 'select',
    requerido: true,
    opciones: [
      {
        valor: 'I',
        etiqueta: 'Fracción I — Desechamiento de demanda o sobreseimiento fuera de audiencia',
      },
      {
        valor: 'II',
        etiqueta: 'Fracción II — Resoluciones sobre suspensión del acto reclamado',
      },
      {
        valor: 'III',
        etiqueta: 'Fracción III — Excesos o defectos en cumplimiento de sentencia de amparo',
      },
      {
        valor: 'IV',
        etiqueta: 'Fracción IV — Otros supuestos previstos en la Ley de Amparo',
      },
    ],
  },
  {
    id: 'agravios_principales',
    pregunta: '¿Cuáles son los principales agravios contra el auto o resolución recurrida?',
    textoAyuda:
      'Describa los errores que cometió la autoridad al dictar el auto o resolución: aplicación incorrecta de causas de improcedencia, exigencia de requisitos no previstos en la ley, indebida valoración de la apariencia del buen derecho para la suspensión, declaración indebida de cumplimiento, etc. Los agravios en queja deben ser concisos y enfocados.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: 1) El Juez de Distrito desechó la demanda al considerar que operaba la causa de improcedencia del artículo 61 fracción XII de la Ley de Amparo, sin embargo dicha causal no es manifiesta e indudable. 2) Omitió prevenir al quejoso para regularizar la demanda conforme al artículo 114 de la Ley de Amparo.',
  },
  {
    id: 'telefono',
    pregunta: 'Teléfono de contacto del abogado responsable',
    textoAyuda: 'Número telefónico para efectos de localización procesal.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 55 1234 5678',
  },
  {
    id: 'email',
    pregunta: 'Correo electrónico del abogado responsable',
    textoAyuda: 'Dirección de correo electrónico para notificaciones electrónicas.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: abogado@despacho.com',
  },
];
