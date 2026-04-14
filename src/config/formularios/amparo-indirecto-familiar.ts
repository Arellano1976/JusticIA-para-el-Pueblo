// Formulario: Amparo Indirecto en Materia Familiar (Plan Abogados — Módulo B)

import type { CampoFormulario } from '@/types/formulario';

export const formularioAmparoIndirectoFamiliar: CampoFormulario[] = [
  {
    id: 'nombre_quejoso',
    pregunta: 'Nombre completo del quejoso',
    textoAyuda:
      'Nombre de la persona cuyos derechos fueron violados por la resolución del juez familiar.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María López García',
  },
  {
    id: 'autoridad_responsable',
    pregunta: '¿Cuál es la autoridad responsable?',
    textoAyuda:
      'El juez familiar que dictó la resolución impugnada. Incluya nombre del juzgado y distrito judicial.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Juez Segundo Familiar del Distrito Judicial de Guadalajara, Jalisco',
  },
  {
    id: 'acto_reclamado',
    pregunta: '¿Cuál es el acto reclamado?',
    textoAyuda:
      'La resolución del juez familiar que se impugna. Incluya fecha, número de expediente y qué decidió el juez.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Resolución interlocutoria de fecha 20 de febrero de 2026 dictada en el expediente 456/2025, que negó la guarda y custodia provisional a favor de la quejosa',
  },
  {
    id: 'fecha_acto',
    pregunta: '¿En qué fecha se dictó la resolución impugnada?',
    textoAyuda:
      'Fecha de la resolución o del acto. Crucial para el plazo de 15 días hábiles.',
    tipo: 'fecha',
    requerido: true,
  },
  {
    id: 'numero_expediente_familiar',
    pregunta: 'Número de expediente del juicio familiar',
    textoAyuda:
      'El número del expediente ante el juzgado familiar.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Expediente 456/2025',
  },
  {
    id: 'derechos_violados',
    pregunta: '¿Qué derechos constitucionales se violaron?',
    textoAyuda:
      'Artículos constitucionales transgredidos. En materia familiar, el artículo 4° (interés superior del menor, protección a la familia) es frecuente.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Artículos 4° (interés superior del menor), 14 (debido proceso, garantía de audiencia), 16 (fundamentación y motivación), 17 (acceso a la justicia)',
  },
  {
    id: 'antecedentes',
    pregunta: 'Narración cronológica de los antecedentes',
    textoAyuda:
      'Relate en orden cronológico la historia del juicio familiar: cuándo se presentó la demanda, qué pruebas se aportaron, qué resolvió el juez y por qué la resolución es incorrecta.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: 1) En enero de 2025 se presentó demanda de guarda y custodia. 2) En la audiencia de medidas provisionales se solicitó custodia provisional. 3) El juez negó la custodia provisional sin valorar las pruebas psicológicas...',
  },
  {
    id: 'argumentos_principales',
    pregunta: '¿Cuáles son los argumentos de inconstitucionalidad?',
    textoAyuda:
      'Explique por qué la resolución del juez familiar viola derechos constitucionales. Estos se convertirán en los conceptos de violación. Incluya el interés superior del menor si hay menores involucrados.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: El juez no consideró el interés superior del menor al negar la custodia. No valoró los dictámenes psicológicos que demuestran que el ambiente con la madre es más propicio. Violó la Convención sobre los Derechos del Niño...',
  },
  {
    id: 'menores_involucrados',
    pregunta: '¿Hay menores de edad involucrados? Indique nombres y edades.',
    textoAyuda:
      'Si hay menores, el amparo tiene reglas especiales de tramitación y el interés superior del menor debe ser el eje de la argumentación.',
    tipo: 'textarea',
    requerido: false,
    placeholder: 'Ejemplo: Sofía Pérez López, 6 años; Diego Pérez López, 4 años',
  },
  {
    id: 'suspension_solicitada',
    pregunta: '¿Solicita la suspensión del acto reclamado?',
    textoAyuda:
      'La suspensión en materia familiar puede ser fundamental para proteger a menores o mantener el statu quo.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'provisional_y_definitiva', etiqueta: 'Sí, suspensión provisional y definitiva' },
      { valor: 'solo_definitiva', etiqueta: 'Solo suspensión definitiva' },
      { valor: 'no', etiqueta: 'No solicitar suspensión' },
    ],
  },
  {
    id: 'telefono',
    pregunta: 'Teléfono de contacto',
    textoAyuda: 'Número del abogado responsable.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 55 1234 5678',
  },
  {
    id: 'email',
    pregunta: 'Correo electrónico',
    textoAyuda: 'Correo del abogado responsable.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: abogado@despacho.com',
  },
];
