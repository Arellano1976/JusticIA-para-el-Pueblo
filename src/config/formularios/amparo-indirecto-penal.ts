// Formulario: Amparo Indirecto en Materia Penal (Plan Abogados — Módulo B)

import type { CampoFormulario } from '@/types/formulario';

export const formularioAmparoIndirectoPenal: CampoFormulario[] = [
  {
    id: 'nombre_quejoso',
    pregunta: 'Nombre completo del quejoso',
    textoAyuda:
      'Nombre de la persona cuyos derechos constitucionales fueron violados por la autoridad penal.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Carlos Pérez Martínez',
  },
  {
    id: 'autoridad_responsable',
    pregunta: '¿Cuál es la autoridad responsable del acto reclamado?',
    textoAyuda:
      'Identifica al juez, tribunal o autoridad que emitió la resolución o acto que se impugna. Incluye tanto la autoridad ordenadora como la ejecutora si aplica.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Juez de Control del Distrito Judicial de Guadalajara, Jalisco (ordenadora) y Director del Centro de Reinserción Social de Jalisco (ejecutora)',
  },
  {
    id: 'acto_reclamado',
    pregunta: '¿Cuál es el acto reclamado?',
    textoAyuda:
      'Describe con precisión la resolución, orden o acto de la autoridad que viola los derechos del quejoso. Incluye fecha, número de causa penal y tipo de resolución.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Auto de vinculación a proceso dictado el 15 de marzo de 2026 en la causa penal 123/2026, por el delito de robo calificado',
  },
  {
    id: 'fecha_acto',
    pregunta: '¿En qué fecha se dictó o ejecutó el acto reclamado?',
    textoAyuda:
      'La fecha es crucial para calcular el plazo de 15 días hábiles para presentar el amparo.',
    tipo: 'fecha',
    requerido: true,
  },
  {
    id: 'numero_causa_penal',
    pregunta: 'Número de causa penal o carpeta de investigación',
    textoAyuda:
      'El número de expediente penal, carpeta de investigación o NUC (Número Único de Causa).',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Causa penal 123/2026 o CI FGE/JAL/2026/12345',
  },
  {
    id: 'derechos_violados',
    pregunta: '¿Qué derechos constitucionales considera violados?',
    textoAyuda:
      'Enumere los artículos constitucionales y derechos humanos de tratados internacionales que fueron transgredidos. Sea específico.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Artículos 14 (debido proceso), 16 (fundamentación y motivación), 19 (requisitos del auto de vinculación), 20 apartado B fracción I (presunción de inocencia)',
  },
  {
    id: 'antecedentes',
    pregunta: 'Narración cronológica de los antecedentes del caso',
    textoAyuda:
      'Relate los hechos en orden cronológico desde la detención o inicio de la investigación hasta el acto que se reclama. Incluya fechas, audiencias relevantes y resoluciones previas.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: 1) El 10 de marzo de 2026 el quejoso fue detenido por elementos de la policía municipal. 2) El 11 de marzo se llevó a cabo la audiencia inicial ante el Juez de Control. 3) El 15 de marzo se dictó auto de vinculación a proceso sin que se acreditaran los datos de prueba suficientes...',
  },
  {
    id: 'argumentos_principales',
    pregunta: '¿Cuáles son los principales argumentos de inconstitucionalidad?',
    textoAyuda:
      'Explique por qué el acto de la autoridad viola los derechos del quejoso. Estos argumentos se convertirán en los conceptos de violación del amparo. Incluya errores de la autoridad, estándares que no aplicó, y criterios jurisprudenciales relevantes.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: El juez de control no valoró correctamente los datos de prueba al dictar la vinculación. No se acreditó la existencia del hecho delictuoso ni la probable participación del quejoso. Se violó el estándar de prueba del artículo 316 del CNPP...',
  },
  {
    id: 'suspension_solicitada',
    pregunta: '¿Solicita la suspensión del acto reclamado?',
    textoAyuda:
      'Indique si se solicita suspensión provisional, definitiva, o ambas, y los efectos que se pretenden.',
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
