// Formulario: Pensión alimenticia para adulto mayor

import type { CampoFormulario } from '@/types/formulario';

export const formularioPensionAdultoMayor: CampoFormulario[] = [
  {
    id: 'nombre_promovente',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu credencial del INE o INAPAM.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: José García López',
  },
  {
    id: 'edad_promovente',
    pregunta: '¿Cuántos años tienes?',
    textoAyuda:
      'Debes tener 60 años o más para solicitar esta pensión como persona adulta mayor.',
    tipo: 'numero',
    requerido: true,
    placeholder: 'Ejemplo: 72',
  },
  {
    id: 'nombre_demandado',
    pregunta: '¿A quién le pides la pensión? Escribe el nombre de tu hijo(a) o familiar.',
    textoAyuda:
      'Puede ser uno o varios hijos. Si son varios, escribe todos los nombres separados por comas. Tus hijos tienen la obligación legal de apoyarte.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: María García Pérez, Roberto García Pérez',
  },
  {
    id: 'relacion',
    pregunta: '¿Qué relación tienes con la(s) persona(s) a quien(es) les pides pensión?',
    textoAyuda:
      'Selecciona el parentesco. La ley obliga a los hijos a dar alimentos a sus padres cuando los necesitan.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'hijos', etiqueta: 'Son mis hijos' },
      { valor: 'nietos', etiqueta: 'Son mis nietos' },
      { valor: 'yerno_nuera', etiqueta: 'Es mi yerno o nuera' },
      { valor: 'otro_familiar', etiqueta: 'Otro familiar con obligación alimentaria' },
    ],
  },
  {
    id: 'domicilio_promovente',
    pregunta: '¿Dónde vives actualmente?',
    textoAyuda:
      'Escribe tu dirección completa: calle, número, colonia, municipio, estado y código postal.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Calle Hidalgo 45, Col. Centro, Zapopan, Jalisco, CP 45100',
  },
  {
    id: 'domicilio_demandado',
    pregunta: '¿Dónde vive(n) tu(s) hijo(s) o la persona a quien le pides pensión?',
    textoAyuda:
      'Si son varios, escribe la dirección de cada uno. Si no sabes la dirección exacta, pon la última que les conozcas.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: María vive en Av. Vallarta 500, Guadalajara. Roberto vive en Calle Juárez 120, Tlaquepaque.',
  },
  {
    id: 'situacion_economica',
    pregunta: '¿Cómo es tu situación económica actualmente?',
    textoAyuda:
      'Cuéntanos si tienes algún ingreso, si puedes trabajar, si tienes ahorros o si dependes totalmente de alguien.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Ya no puedo trabajar por mi edad y mis enfermedades. No tengo ahorros. Vivía con mi hija pero me sacó de su casa.',
  },
  {
    id: 'pension_gobierno',
    pregunta: '¿Recibes alguna pensión del gobierno (IMSS, ISSSTE, Bienestar)?',
    textoAyuda:
      'Si recibes algún apoyo del gobierno, dinos cuál y cuánto. Esto no impide que pidas pensión a tus hijos — si la pensión del gobierno no alcanza, tus hijos deben completar.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Recibo $3,000 del IMSS y $3,250 de la Pensión del Bienestar, pero no me alcanza para mis medicamentos',
  },
  {
    id: 'padecimientos',
    pregunta: '¿Tienes alguna enfermedad o problema de salud?',
    textoAyuda:
      'Si tienes enfermedades que requieren tratamiento, medicamentos o atención especial, descríbelas. Esto fortalece tu demanda.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Tengo diabetes tipo 2, hipertensión y problemas de la rodilla. Necesito medicamentos diarios y consultas cada mes.',
  },
  {
    id: 'necesidades',
    pregunta: '¿Qué gastos necesitas cubrir con la pensión?',
    textoAyuda:
      'Escribe todo lo que necesitas pagar: comida, medicinas, doctor, renta, ropa, asistencia personal, etc.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo:\n- Comida: $3,000 al mes\n- Medicamentos: $2,500 al mes\n- Doctor: $1,500 al mes\n- Renta: $3,500 al mes\n- Ropa y artículos personales: $500 al mes',
  },
  {
    id: 'ocupacion_demandado',
    pregunta: '¿A qué se dedican tus hijos? ¿Dónde trabajan?',
    textoAyuda:
      'Si sabes en qué trabajan y cuánto ganan aproximadamente, escríbelo. Esto ayuda a que el juez fije una pensión justa.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: María es contadora en una empresa y gana como $20,000 al mes. Roberto tiene un negocio propio.',
  },
  {
    id: 'hechos',
    pregunta: 'Cuéntanos qué pasó. ¿Por qué necesitas pedir esta pensión?',
    textoAyuda:
      'Escribe con tus palabras: ¿tus hijos dejaron de ayudarte? ¿Te sacaron de tu casa? ¿Se niegan a darte dinero para tus medicinas? Cuéntanos desde cuándo.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Desde hace un año mis hijos dejaron de darme dinero. Antes vivía con mi hija María pero me corrió de su casa en enero. Roberto no me visita ni me habla. No tengo para mis medicinas ni para comer bien.',
  },
  {
    id: 'telefono',
    pregunta: '¿Cuál es tu número de teléfono?',
    textoAyuda:
      'Un número donde podamos contactarte. Puede ser el tuyo o el de alguien de confianza que te ayude.',
    tipo: 'tel',
    requerido: true,
    placeholder: 'Ejemplo: 33 1234 5678',
  },
  {
    id: 'email',
    pregunta: '¿Cuál es tu correo electrónico?',
    textoAyuda:
      'Si no tienes correo, pide a alguien de confianza que te preste el suyo. Ahí enviaremos tu documento.',
    tipo: 'email',
    requerido: true,
    placeholder: 'Ejemplo: jose.garcia@gmail.com',
  },
];
