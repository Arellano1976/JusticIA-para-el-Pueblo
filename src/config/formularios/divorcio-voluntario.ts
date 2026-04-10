// Formulario: Divorcio voluntario (cuando ambos están de acuerdo)

import type { CampoFormulario } from '@/types/formulario';
import { ESTADOS_MEXICO } from '../estados-mexico';

export const formularioDivorcioVoluntario: CampoFormulario[] = [
  {
    id: 'nombre_conyuge1',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu acta de matrimonio o identificación oficial. Incluye tus dos apellidos.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María López García',
  },
  {
    id: 'nombre_conyuge2',
    pregunta: '¿Cuál es el nombre completo de tu esposo(a)?',
    textoAyuda:
      'Escribe el nombre de tu pareja tal como aparece en el acta de matrimonio. Incluye sus dos apellidos.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Pérez Martínez',
  },
  {
    id: 'fecha_matrimonio',
    pregunta: '¿En qué fecha se casaron?',
    textoAyuda:
      'Pon la fecha que aparece en tu acta de matrimonio. Si no la recuerdas exactamente, revisa tu acta.',
    tipo: 'fecha',
    requerido: true,
    placeholder: 'Ejemplo: 2015-06-20',
  },
  {
    id: 'lugar_matrimonio',
    pregunta: '¿En qué estado se casaron?',
    textoAyuda:
      'Selecciona el estado donde se celebró el matrimonio. Esto es importante porque las leyes cambian según el estado.',
    tipo: 'select',
    requerido: true,
    opciones: ESTADOS_MEXICO.map((e) => ({
      valor: e.id,
      etiqueta: e.nombre,
    })),
  },
  {
    id: 'estado',
    pregunta: '¿En qué estado viven actualmente?',
    textoAyuda:
      'Selecciona el estado donde viven ahora. El trámite se presenta en el juzgado de este estado.',
    tipo: 'select',
    requerido: true,
    opciones: ESTADOS_MEXICO.map((e) => ({
      valor: e.id,
      etiqueta: e.nombre,
    })),
  },
  {
    id: 'domicilio_conyugal',
    pregunta: '¿Cuál es la dirección donde viven (o vivían) juntos?',
    textoAyuda:
      'Escribe la dirección completa del domicilio conyugal: calle, número, colonia, municipio o alcaldía, estado y código postal.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Calle Reforma 123, Col. Centro, Alcaldía Cuauhtémoc, Ciudad de México, CP 06000',
  },
  {
    id: 'hijos_menores',
    pregunta: '¿Tienen hijos menores de 18 años? Si es así, escribe sus nombres y edades.',
    textoAyuda:
      'Si tienen hijos menores de edad, escribe el nombre completo y la edad de cada uno. Si no tienen hijos o todos son mayores de edad, escribe "No tenemos hijos menores de edad".',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo:\n- Ana Pérez López, 8 años\n- Carlos Pérez López, 5 años\n\nO bien: No tenemos hijos menores de edad',
  },
  {
    id: 'acuerdo_custodia',
    pregunta: '¿Ya decidieron con quién vivirán los hijos?',
    textoAyuda:
      'Si tienen hijos menores, explica el acuerdo al que llegaron: con quién vivirán los niños y cómo serán las visitas del otro padre/madre. Si no tienen hijos menores, escribe "No aplica".',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Los niños vivirán con su mamá María López. Su papá Juan Pérez los verá los fines de semana y la mitad de las vacaciones / No aplica',
  },
  {
    id: 'acuerdo_alimentos',
    pregunta: '¿Ya acordaron la pensión alimenticia para los hijos?',
    textoAyuda:
      'Si tienen hijos menores, describe cuánto dinero dará cada quien para los gastos de los niños y cada cuándo. Si no tienen hijos menores, escribe "No aplica".',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Juan Pérez pagará $5,000 pesos mensuales para los dos niños, los días 1 y 15 de cada mes / No aplica',
  },
  {
    id: 'bienes',
    pregunta: '¿Tienen propiedades o cosas de valor que compraron juntos?',
    textoAyuda:
      'Describe brevemente los bienes que adquirieron durante el matrimonio: casa, carro, cuentas de banco, muebles, etc. Si no tienen bienes compartidos, escribe "No tenemos bienes en común".',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Una casa en Calle Juárez #200, un carro Honda Civic 2020, y una cuenta de ahorro en BBVA / No tenemos bienes en común',
  },
  {
    id: 'acuerdo_bienes',
    pregunta: '¿Ya decidieron cómo se repartirán las cosas?',
    textoAyuda:
      'Explica cómo van a dividir los bienes que tienen en común. Si no tienen bienes, escribe "No aplica".',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: La casa se queda María López, el carro se queda Juan Pérez, y la cuenta de banco se divide en partes iguales / No aplica',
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
