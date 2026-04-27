// Formulario: Recurso de Apelación (Plan Abogados — Módulo B)

import type { CampoFormulario } from '@/types/formulario';

export const formularioRecursoApelacion: CampoFormulario[] = [
  {
    id: 'nombre_apelante',
    pregunta: 'Nombre completo del apelante',
    textoAyuda:
      'Nombre de la parte procesal que interpone el recurso de apelación contra la resolución de primera instancia.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María Elena Gutiérrez Sánchez',
  },
  {
    id: 'autoridad_que_dicto',
    pregunta: '¿Qué juzgado de primera instancia dictó la resolución que se apela?',
    textoAyuda:
      'Identifique con precisión el órgano jurisdiccional de primera instancia que emitió la sentencia o auto apelado. Incluya denominación completa, distrito judicial y entidad federativa.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Juzgado Segundo de lo Civil del Distrito Judicial de Querétaro, Querétaro',
  },
  {
    id: 'acto_apelado',
    pregunta: '¿Qué resolución se apela (sentencia o auto)?',
    textoAyuda:
      'Describa si se trata de una sentencia definitiva o un auto interlocutorio, e indique de manera concreta el sentido de la resolución impugnada.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Sentencia definitiva que declaró improcedente la acción reivindicatoria y absolvió al demandado de todas las prestaciones reclamadas',
  },
  {
    id: 'fecha_resolucion',
    pregunta: '¿En qué fecha se dictó la resolución apelada?',
    textoAyuda:
      'La fecha es fundamental para verificar que el recurso se interpone dentro del plazo legal de apelación.',
    tipo: 'fecha',
    requerido: true,
  },
  {
    id: 'numero_expediente',
    pregunta: 'Número de expediente del juicio de primera instancia',
    textoAyuda:
      'El número de expediente asignado por el juzgado de origen donde se tramita el juicio principal.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Expediente 456/2025',
  },
  {
    id: 'materia_apelacion',
    pregunta: '¿En qué materia se tramita la apelación?',
    textoAyuda:
      'La materia determina el marco normativo aplicable: CNPP para penal, código procesal estatal o CNCPF para civil y familiar.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'penal', etiqueta: 'Penal' },
      { valor: 'civil', etiqueta: 'Civil' },
      { valor: 'familiar', etiqueta: 'Familiar' },
    ],
  },
  {
    id: 'agravios_principales',
    pregunta: '¿Cuáles son los principales agravios que se hacen valer contra la resolución?',
    textoAyuda:
      'Describa los errores que cometió el juzgador de primera instancia: indebida valoración de pruebas, incorrecta interpretación de la ley, omisión de estudio de pretensiones, violaciones al procedimiento, etc. Cada argumento se desarrollará como un agravio independiente.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: 1) El juez no valoró el dictamen pericial ofrecido por mi parte. 2) Aplicó incorrectamente el artículo 2108 del Código Civil al determinar los daños. 3) Omitió pronunciarse sobre la reconvención planteada.',
  },
  {
    id: 'pruebas_nuevas',
    pregunta: '¿Se ofrecen pruebas nuevas en apelación?',
    textoAyuda:
      'Indique si existen pruebas supervenientes o que no pudieron ofrecerse en primera instancia y que se pretenden desahogar en la alzada. Si no hay, puede dejarlo en blanco.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Documental superveniente consistente en el acta de defunción expedida con posterioridad a la sentencia de primera instancia',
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
