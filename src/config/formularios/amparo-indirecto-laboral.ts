// Formulario: Amparo Indirecto en Materia Laboral (Plan Abogados — Módulo B)

import type { CampoFormulario } from '@/types/formulario';

export const formularioAmparoIndirectoLaboral: CampoFormulario[] = [
  {
    id: 'nombre_quejoso',
    pregunta: 'Nombre completo del quejoso',
    textoAyuda:
      'Nombre del trabajador o persona cuyos derechos laborales fueron violados.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Roberto Hernández Díaz',
  },
  {
    id: 'autoridad_responsable',
    pregunta: '¿Cuál es la autoridad responsable?',
    textoAyuda:
      'La autoridad laboral que emitió el acto: Junta de Conciliación, tribunal laboral, IMSS, ISSSTE, patrón con apoyo de autoridad, etc.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Junta Especial Número 14 de la Federal de Conciliación y Arbitraje con residencia en Guadalajara, Jalisco',
  },
  {
    id: 'acto_reclamado',
    pregunta: '¿Cuál es el acto reclamado?',
    textoAyuda:
      'La resolución o acto de la autoridad laboral que se impugna. Sea preciso con fecha, número de expediente y contenido de la resolución.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Laudo dictado el 10 de enero de 2026 en el expediente laboral 789/2024, que absolvió al patrón de la indemnización por despido injustificado',
  },
  {
    id: 'fecha_acto',
    pregunta: '¿En qué fecha se dictó o ejecutó el acto?',
    textoAyuda:
      'Fecha de la resolución o acto. Recuerde el plazo de 15 días hábiles para el amparo.',
    tipo: 'fecha',
    requerido: true,
  },
  {
    id: 'numero_expediente_laboral',
    pregunta: 'Número de expediente laboral',
    textoAyuda:
      'Número del expediente ante la Junta o tribunal laboral.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Expediente laboral 789/2024',
  },
  {
    id: 'derechos_violados',
    pregunta: '¿Qué derechos constitucionales se violaron?',
    textoAyuda:
      'Artículos constitucionales transgredidos. En materia laboral, los artículos 5° (libertad de trabajo) y 123 (derechos laborales) son fundamentales.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Artículos 5° (libertad de trabajo), 14 (debido proceso), 16 (fundamentación y motivación), 123 apartado A fracciones I y XXII (estabilidad laboral, despido injustificado)',
  },
  {
    id: 'antecedentes',
    pregunta: 'Narración cronológica de los antecedentes',
    textoAyuda:
      'Historia del caso laboral: relación de trabajo, conflicto, procedimiento ante la Junta o tribunal, y la resolución impugnada.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: 1) El quejoso trabajó para la empresa X desde enero de 2020. 2) Fue despedido el 5 de junio de 2024 sin justificación. 3) Se presentó demanda laboral por despido injustificado. 4) La Junta dictó laudo absolutorio sin valorar correctamente las pruebas...',
  },
  {
    id: 'argumentos_principales',
    pregunta: '¿Cuáles son los argumentos de inconstitucionalidad?',
    textoAyuda:
      'Explique por qué la resolución laboral viola derechos constitucionales. Estos se convertirán en los conceptos de violación. Incluya errores en valoración de pruebas, violaciones al debido proceso, o inaplicación de principios protectores del derecho laboral.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: La Junta no aplicó el principio in dubio pro operario al valorar las pruebas. No consideró que la carga de la prueba del despido corresponde al patrón (art. 784 LFT). Valoró indebidamente los testimonios...',
  },
  {
    id: 'relacion_laboral',
    pregunta: 'Describa brevemente la relación laboral',
    textoAyuda:
      'Puesto, antigüedad, salario, tipo de contrato, prestaciones. Estos datos contextualizan el amparo.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Puesto: operador de maquinaria. Antigüedad: 4 años. Salario: $12,000 mensuales. Contrato: tiempo indeterminado. Prestaciones: IMSS, aguinaldo, vacaciones.',
  },
  {
    id: 'suspension_solicitada',
    pregunta: '¿Solicita la suspensión del acto reclamado?',
    textoAyuda:
      'En materia laboral, la suspensión puede evitar ejecución de laudos o actos que afecten derechos del trabajador.',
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
