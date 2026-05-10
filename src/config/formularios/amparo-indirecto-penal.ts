// Formulario: Amparo Indirecto — Negativa de Atención Médica IMSS
// Las opciones de unidad_imss se inyectan dinámicamente según el estado en formulario/page.tsx
// Las opciones de servicio_medico provienen de SERVICIOS_MEDICOS_IMSS en imss-unidades.ts

import type { CampoFormulario } from '@/types/formulario';

export const formularioAmparoIndirectoPenal: CampoFormulario[] = [
  // ── BLOQUE 1: QUIEN PROMUEVE ──────────────────────────────────────────
  {
    id: 'quien_promueve',
    pregunta: '¿Quién va a presentar este amparo?',
    textoAyuda:
      'Si eres el paciente, selecciona "Yo mismo". Si el paciente está incapacitado o es menor de edad, selecciona "Lo pido por un familiar mío".',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'paciente', etiqueta: 'Yo mismo (soy el paciente)' },
      { valor: 'familiar', etiqueta: 'Lo pido por un familiar mío' },
    ],
  },
  {
    id: 'nombre_quejoso',
    pregunta: '¿Cuál es el nombre completo del PACIENTE (quien necesita atención)?',
    textoAyuda:
      'Escribe el nombre completo tal como aparece en la credencial del IMSS o INE. Este nombre es el que irá como quejoso en el amparo.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María Guadalupe Hernández Torres',
  },
  {
    id: 'nombre_promotor',
    pregunta: '¿Cuál es tu nombre completo y tu parentesco con el paciente?',
    textoAyuda:
      'Escribe TU nombre completo y entre paréntesis tu parentesco con el paciente.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Carlos Hernández Torres (hijo del paciente)',
    dependeDe: { campo: 'quien_promueve', valor: 'familiar' },
  },
  {
    id: 'numero_seguridad_social',
    pregunta: '¿Cuál es el Número de Seguridad Social (NSS) del paciente?',
    textoAyuda:
      'Son 11 dígitos que aparecen en la tarjeta del IMSS o en el portal imss.gob.mx. Si no lo tienes, escribe "No disponible".',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: 12345678901 o "No disponible"',
  },

  // ── BLOQUE 2: UNIDAD MÉDICA Y SERVICIO ────────────────────────────────
  {
    id: 'unidad_imss',
    pregunta: '¿En qué Hospital o Clínica del IMSS te negaron la atención?',
    textoAyuda:
      'Selecciona la unidad médica del IMSS donde ocurrió la negativa. Si no ves tu hospital, selecciona "Otra unidad" y escríbelo en la siguiente pregunta.',
    tipo: 'select',
    requerido: true,
    opciones: [
      // Las opciones reales se inyectan en formulario/page.tsx según el estado elegido.
      // Este arreglo es el fallback si no hay inyección.
      { valor: 'otra_unidad', etiqueta: 'Otra unidad (escríbela en el siguiente campo)' },
    ],
  },
  {
    id: 'unidad_imss_otra',
    pregunta: '¿Cuál es el nombre exacto del hospital o clínica del IMSS?',
    textoAyuda: 'Escribe el nombre completo de la unidad médica tal como aparece en tus documentos del IMSS.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Hospital General de Zona 14, Guadalajara, Jalisco',
    dependeDe: { campo: 'unidad_imss', valor: 'otra_unidad' },
  },
  {
    id: 'servicio_medico',
    pregunta: '¿Cuál es el Servicio Médico donde ocurrió la negativa?',
    textoAyuda:
      'Selecciona el área o especialidad del hospital que negó la atención. Esto determina quién es la autoridad responsable en el amparo.',
    tipo: 'select',
    requerido: true,
    opciones: [
      // Las opciones reales se inyectan desde SERVICIOS_MEDICOS_IMSS en formulario/page.tsx
      { valor: 'urgencias', etiqueta: 'Urgencias' },
    ],
  },

  // ── BLOQUE 3: EL PROBLEMA MÉDICO ─────────────────────────────────────
  {
    id: 'enfermedad_diagnostico',
    pregunta: '¿Cuál es la enfermedad o el problema de salud del paciente?',
    textoAyuda:
      'Si tienes diagnóstico médico, escríbelo. Si no, describe los síntomas con tus propias palabras. No necesitas usar términos médicos.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: "Diabetes tipo 2 con insuficiencia renal" / "Cáncer de mama con tratamiento de quimioterapia suspendido" / "Dolor severo en el pecho con dificultad para respirar"',
  },
  {
    id: 'es_urgente',
    pregunta: '¿La situación pone en riesgo la vida o hay riesgo de daño grave e irreversible?',
    textoAyuda:
      'Si hay riesgo de muerte o de un daño permanente irreversible si no se atiende de inmediato, el juez puede ordenar al IMSS actuar en ese mismo momento (suspensión de plano).',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'si', etiqueta: 'Sí — hay riesgo de vida o daño grave e irreversible' },
      { valor: 'no', etiqueta: 'No es urgencia inmediata, pero necesito la atención' },
    ],
  },

  // ── BLOQUE 4: EL ACTO RECLAMADO ───────────────────────────────────────
  {
    id: 'tipo_negativa',
    pregunta: '¿Cuál es el acto que te niega el IMSS? (acto reclamado)',
    textoAyuda:
      'Selecciona la opción que mejor describe lo que el IMSS se negó a hacer o proporcionarte.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'negativa_atencion_medica',           etiqueta: 'Negativa de Atención Médica (me rechazaron sin atenderme)' },
      { valor: 'negativa_urgencias',                  etiqueta: 'Negativa de Atención en Urgencias (me mandaron a casa siendo urgencia)' },
      { valor: 'retraso_atencion',                    etiqueta: 'Retraso Injustificado en la Atención Médica Urgente' },
      { valor: 'negativa_medicamento',                etiqueta: 'Negativa a Proporcionar Medicamento Recetado (no lo dan en farmacia)' },
      { valor: 'negativa_cirugia',                    etiqueta: 'Negativa a Realizar Cirugía o Procedimiento Médico' },
      { valor: 'negativa_procedimientos',             etiqueta: 'Negativa a Proporcionar Procedimientos Médicos Indicados' },
      { valor: 'negativa_transfusion',                etiqueta: 'Negativa a Realizar Transfusión de Sangre o Hemoderivados' },
      { valor: 'negativa_hospitalizacion',            etiqueta: 'Negativa de Hospitalización o Alta Médica Prematura con Riesgo de Vida' },
      { valor: 'negativa_tratamiento_oncologico',     etiqueta: 'Negativa o Suspensión de Tratamiento Oncológico (quimio, radioterapia, inmunoterapia)' },
      { valor: 'negativa_especialista',               etiqueta: 'Negativa de Referencia a Médico Especialista o de Cita con Especialista' },
      { valor: 'negativa_estudios',                   etiqueta: 'Negativa a Realizar Estudios Diagnósticos (laboratorio, rayos X, resonancia, ultrasonido)' },
      { valor: 'negativa_rehabilitacion',             etiqueta: 'Negativa de Rehabilitación Física o Terapia Indicada por Médico' },
      { valor: 'negativa_traslado',                   etiqueta: 'Negativa de Traslado a Unidad de Mayor Especialidad cuando es Necesario' },
      { valor: 'negativa_informacion',                etiqueta: 'Negativa a Proporcionar Información Médica (diagnóstico, pronóstico, historial clínico)' },
      { valor: 'negativa_licencia',                   etiqueta: 'Negativa a Otorgar Licencia Médica o Incapacidad que Procede por Ley' },
      { valor: 'negativa_insumos',                    etiqueta: 'Negativa a Proporcionar Material Médico, Prótesis, Órtesis o Dispositivos Médicos' },
      { valor: 'negativa_proteccion_vida',            etiqueta: 'Negativa a Proteger la Vida del Paciente (omisión ante cuadro clínico grave)' },
      { valor: 'negativa_atencion_neonatal',          etiqueta: 'Negativa de Atención Adecuada a Recién Nacido o Neonato en Estado Crítico' },
      { valor: 'otro',                                etiqueta: 'Otra omisión o negativa no listada' },
    ],
  },
  {
    id: 'descripcion_negativa',
    pregunta: 'Cuéntanos con detalle qué pasó cuando fuiste al IMSS',
    textoAyuda:
      'Describe qué día fuiste, qué pediste, qué te dijeron y por qué razón se negaron. Incluye cualquier detalle que recuerdes.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: "El 5 de mayo de 2026 llevé a mi mamá a urgencias del HGZ 14 porque tenía dolor en el pecho. El médico de guardia la revisó y dijo que estaba bien para irse a casa. Pedimos que la hospitalizaran porque el dolor seguía pero nos dijeron que no había camas. Al día siguiente tuvo un infarto."',
  },
  {
    id: 'fecha_negativa',
    pregunta: '¿Cuándo ocurrió la negativa? (fecha aproximada)',
    textoAyuda:
      'Si ocurrió en varios días, escribe el rango. Si no recuerdas la fecha exacta, escribe el mes y año.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: 5 de mayo de 2026 / última semana de abril 2026',
  },
  {
    id: 'razon_que_dio_imss',
    pregunta: '¿Qué razón te dio el IMSS para no atenderte?',
    textoAyuda:
      'Si te dieron alguna razón, escríbela. Si no te explicaron nada, escríbelo también.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: "Dijeron que el medicamento estaba desabastecido" / "Dijeron que no era urgencia" / "No dieron ninguna razón" / "Dijeron que no cotizaba suficiente"',
  },

  // ── BLOQUE 5: CONTACTO Y NOTIFICACIONES ──────────────────────────────
  {
    id: 'domicilio_notificaciones',
    pregunta: '¿Cuál es tu dirección completa para recibir notificaciones del juzgado?',
    textoAyuda:
      'Escribe calle, número, colonia, municipio, estado y código postal.',
    tipo: 'textarea',
    requerido: true,
    placeholder: 'Ejemplo: Calle Morelos #45, Col. Centro, Tlajomulco de Zúñiga, Jalisco, CP 45640',
  },
  {
    id: 'telefono',
    pregunta: '¿Cuál es tu número de teléfono celular (con WhatsApp de preferencia)?',
    textoAyuda: 'Para contactarte si necesitamos aclarar algo de tu caso.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 33 1234 5678',
  },
  {
    id: 'email',
    pregunta: '¿Cuál es tu correo electrónico?',
    textoAyuda:
      'A este correo enviaremos tu documento terminado. Verifica que esté bien escrito.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: maria.hernandez@gmail.com',
  },
];
