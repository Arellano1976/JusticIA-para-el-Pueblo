// Formulario: Recurso de Revisión en Amparo (Plan Abogados — Módulo B)

import type { CampoFormulario } from '@/types/formulario';

export const formularioRecursoRevisionAmparo: CampoFormulario[] = [
  {
    id: 'nombre_recurrente',
    pregunta: 'Nombre completo del recurrente (quejoso en el amparo)',
    textoAyuda:
      'Nombre de la parte que interpone el recurso de revisión contra la sentencia del Juzgado de Distrito. Generalmente es el quejoso cuyo amparo fue negado o sobreseído.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Roberto Carlos Méndez Vallejo',
  },
  {
    id: 'juzgado_distrito',
    pregunta: '¿Qué Juzgado de Distrito dictó la sentencia de amparo que se recurre?',
    textoAyuda:
      'Identifique con precisión el órgano jurisdiccional federal que pronunció la sentencia de amparo recurrida. Incluya número de juzgado, materia, circuito y entidad federativa.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Juzgado Tercero de Distrito en Materia Penal en el Estado de Jalisco, con residencia en Guadalajara',
  },
  {
    id: 'numero_amparo',
    pregunta: 'Número de expediente del juicio de amparo',
    textoAyuda:
      'El número de expediente asignado por el Juzgado de Distrito al juicio de amparo indirecto en el cual se dictó la sentencia que se recurre.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juicio de Amparo 789/2025',
  },
  {
    id: 'sentencia_recurrida',
    pregunta: '¿Qué decidió el Juzgado de Distrito en la sentencia de amparo?',
    textoAyuda:
      'Describa el sentido de la sentencia que se impugna: si negó el amparo, sobreseyó el juicio, o concedió el amparo parcialmente. Incluya las razones principales que dio el Juez de Distrito para resolver en ese sentido.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: El Juzgado de Distrito negó el amparo solicitado al considerar que el auto de vinculación a proceso cumplía con los requisitos del artículo 19 constitucional, sin valorar adecuadamente que los datos de prueba eran insuficientes',
  },
  {
    id: 'fecha_sentencia',
    pregunta: '¿En qué fecha se dictó la sentencia de amparo recurrida?',
    textoAyuda:
      'La fecha es esencial para verificar que el recurso se interpone dentro del plazo de diez días hábiles que establece el artículo 86 de la Ley de Amparo.',
    tipo: 'fecha',
    requerido: true,
  },
  {
    id: 'materia_amparo',
    pregunta: '¿En qué materia se tramitó el juicio de amparo?',
    textoAyuda:
      'La materia del amparo es relevante para determinar el Tribunal Colegiado competente y los criterios jurisprudenciales aplicables.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'penal', etiqueta: 'Penal' },
      { valor: 'civil', etiqueta: 'Civil' },
      { valor: 'familiar', etiqueta: 'Familiar' },
      { valor: 'laboral', etiqueta: 'Laboral' },
      { valor: 'administrativa', etiqueta: 'Administrativa' },
    ],
  },
  {
    id: 'agravios_principales',
    pregunta: '¿Cuáles son los principales agravios contra la sentencia del Juzgado de Distrito?',
    textoAyuda:
      'Describa los errores que cometió el Juez de Distrito en su sentencia: indebida interpretación de derechos fundamentales, omisión de estudio de conceptos de violación, aplicación de estándar de escrutinio incorrecto, sobreseimiento indebido, valoración incorrecta de pruebas, etc. Recuerde que los agravios se dirigen contra la sentencia, no contra el acto de la autoridad responsable.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: 1) El Juez de Distrito omitió estudiar el tercer concepto de violación relativo al derecho de defensa adecuada. 2) Aplicó incorrectamente el estándar de prueba para el auto de vinculación. 3) Declaró inoperante un concepto de violación que contenía argumentos suficientes para conceder el amparo.',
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
