// Formulario: Demanda de alimentos (pensión alimenticia)

import type { CampoFormulario } from '@/types/formulario';
import { ESTADOS_MEXICO } from '../estados-mexico';

/**
 * @deprecated Usa CampoFormulario de @/types/formulario en su lugar.
 */
export type PreguntaFormulario = CampoFormulario;

/**
 * @deprecated Usa OpcionCampo de @/types/formulario en su lugar.
 */
export type OpcionSelect = import('@/types/formulario').OpcionCampo;

export const formularioDemandaAlimentos: CampoFormulario[] = [
  {
    id: 'nombre_promovente',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu identificación oficial (INE o pasaporte). Incluye tus dos apellidos.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María López García',
  },
  {
    id: 'nombre_demandado',
    pregunta: '¿Cuál es el nombre completo de la persona que te debe dar pensión?',
    textoAyuda:
      'Escribe el nombre completo de quien debe darte dinero para alimentos. Si no sabes su segundo apellido, pon lo que sepas.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Pérez Martínez',
  },
  {
    id: 'relacion',
    pregunta: '¿Qué relación tienes con esa persona?',
    textoAyuda:
      'Selecciona cómo se relacionan. Esto le dice al juez por qué esa persona debe darte pensión.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'exconyuge', etiqueta: 'Es mi ex esposo(a)' },
      { valor: 'concubino', etiqueta: 'Es mi ex pareja (vivimos juntos sin casarnos)' },
      { valor: 'padre_madre', etiqueta: 'Es el padre / la madre de mis hijos' },
      { valor: 'hijo_padre', etiqueta: 'Soy su hijo(a) y necesito pensión de mi padre/madre' },
      { valor: 'padre_hijo', etiqueta: 'Soy su padre/madre y necesito que mi hijo(a) me apoye' },
      { valor: 'otro', etiqueta: 'Otra relación familiar' },
    ],
  },
  {
    id: 'hijos',
    pregunta: '¿Tienes hijos con esa persona? Escribe sus nombres y edades.',
    textoAyuda:
      'Si pides pensión para tus hijos, escribe el nombre completo y la edad de cada uno. Si no tienes hijos con esa persona, escribe "No aplica".',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo:\n- Ana Pérez López, 8 años\n- Carlos Pérez López, 5 años',
  },
  {
    id: 'domicilio_promovente',
    pregunta: '¿Cuál es tu dirección donde vives actualmente?',
    textoAyuda:
      'Escribe tu domicilio completo: calle, número, colonia, municipio o alcaldía, estado y código postal.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Calle Reforma 123, Col. Centro, Alcaldía Cuauhtémoc, Ciudad de México, CP 06000',
  },
  {
    id: 'domicilio_demandado',
    pregunta: '¿Sabes dónde vive la persona que te debe pensión?',
    textoAyuda:
      'Si conoces su dirección, escríbela completa. Si no la sabes exactamente, pon la última dirección que le conoces o su lugar de trabajo.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Av. Juárez 456, Col. Roma Norte, Alcaldía Cuauhtémoc, Ciudad de México, CP 06700',
  },
  {
    id: 'estado',
    pregunta: '¿En qué estado de la República vives?',
    textoAyuda:
      'Esto nos ayuda a dirigir tu escrito al juzgado correcto y usar las leyes de tu estado.',
    tipo: 'select',
    requerido: true,
    opciones: ESTADOS_MEXICO.map((e) => ({
      valor: e.id,
      etiqueta: e.nombre,
    })),
  },
  {
    id: 'ocupacion_demandado',
    pregunta: '¿A qué se dedica esa persona? ¿Dónde trabaja?',
    textoAyuda:
      'Escribe su trabajo, oficio o negocio. Si sabes el nombre de la empresa, inclúyelo. Esto ayuda a calcular cuánto puede pagar.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Trabaja como contador en la empresa Grupo Industrial del Norte, S.A. de C.V.',
  },
  {
    id: 'ingresos_estimados',
    pregunta: '¿Cuánto crees que gana esa persona al mes (aproximado)?',
    textoAyuda:
      'No tienes que saber la cantidad exacta. Pon lo que creas que gana al mes en pesos. Si no tienes idea, pon 0.',
    tipo: 'numero',
    requerido: false,
    placeholder: 'Ejemplo: 15000',
  },
  {
    id: 'necesidades',
    pregunta: '¿Qué gastos necesitas cubrir con la pensión?',
    textoAyuda:
      'Marca todo lo que necesitas pagar. Puedes incluir montos aproximados si los conoces.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo:\n- Comida: $3,000 al mes\n- Escuela y útiles: $2,500 al mes\n- Doctor y medicinas: $1,000 al mes\n- Renta: $4,000 al mes\n- Ropa y zapatos: $500 al mes',
  },
  {
    id: 'hechos',
    pregunta: 'Cuéntanos brevemente qué pasó. ¿Por qué necesitas pedir esta pensión?',
    textoAyuda:
      'Escribe con tus propias palabras qué pasó: cuándo dejó de darte dinero, si se fue de la casa, si se niega a pagar, etc. No te preocupes por usar palabras legales.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Desde enero de 2025 mi ex esposo dejó de darme dinero para los niños. Se fue de la casa y no quiere cooperar con los gastos de la escuela ni de la comida.',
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
    placeholder: 'Ejemplo: maria.lopez@gmail.com',
  },
];
