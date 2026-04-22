// Formulario: Amparo Indirecto en Materia Laboral

import type { CampoFormulario } from '@/types/formulario';

export const formularioAmparoIndirectoLaboral: CampoFormulario[] = [
  {
    id: 'nombre_quejoso',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu identificación oficial (INE o pasaporte). Incluye tus dos apellidos. Eres la persona que estás presentando el amparo.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Roberto Mendoza Torres',
  },
  {
    id: 'autoridad_responsable',
    pregunta: '¿Cuál es el nombre del juez o tribunal que emitió la sentencia?',
    textoAyuda:
      'Escribe el nombre del juez o el tribunal laboral que dictó la resolución que impugnas. Por ejemplo: Junta de Conciliación y Arbitraje, Tribunal Laboral, etc.',
    tipo: 'texto',
    requerido: true,
    placeholder:
      'Ejemplo: Junta de Conciliación y Arbitraje No. 12 del Estado de México / Tribunal Laboral del Distrito Judicial de Jalisco',
  },
  {
    id: 'acto_reclamado',
    pregunta: '¿Cuál es la sentencia laboral que estás impugnando?',
    textoAyuda:
      'Describe la sentencia o resolución del tribunal laboral que crees es injusta. Por ejemplo: una decisión sobre indemnización, prestaciones, reinstalación, etc.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: La sentencia de fecha 10 de marzo de 2025 en la que el tribunal rechazó mi demanda de reinstalación laboral, aunque fue un despido injustificado / La resolución que negó mis prestaciones de antigüedad',
  },
  {
    id: 'derechos_violados',
    pregunta: '¿Cuáles de tus derechos laborales crees que fueron violados?',
    textoAyuda:
      'Describe los derechos que se violaron en la sentencia. Por ejemplo: derecho al trabajo, derecho a prestaciones, derecho a la defensa, derecho a un juicio justo, etc.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Se violó mi derecho al trabajo porque el tribunal no consideró que fui despedido sin justa causa / Me violaron mi derecho a las prestaciones porque el tribunal dijo que no tenía derecho a antigüedad / Se violó mi derecho a la defensa porque no me permitieron presentar todas las pruebas',
  },
  {
    id: 'antecedentes',
    pregunta: '¿Cuáles fueron los hechos del conflicto laboral?',
    textoAyuda:
      'Cuéntanos brevemente qué pasó: cuánto tiempo trabajaste, por qué te despidieron, cómo fue el proceso ante el tribunal.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Trabajé 8 años en la empresa sin problemas. De repente, sin avisar y sin motivo, me despidieron diciendo que no servía. Nunca me dieron explicación formal. Presenté demanda ante la Junta pero el tribunal dijo que el despido fue justificado aunque yo nunca cometí falta alguna.',
  },
  {
    id: 'conceptos_violacion',
    pregunta: '¿Por qué crees que la sentencia es injusta?',
    textoAyuda:
      'Explica por qué la decisión del tribunal es incorrecta. No necesita ser con palabras legales exactas, cuéntalo como lo entiendas.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Es injusto porque la ley dice que un despido sin motivo es despido injustificado, pero el tribunal ignoró esto. / Presenté pruebas de mi buen desempeño pero el tribunal no las consideró. / El tribunal solo escuchó lo que dijo el patrón sin verificar si era verdad.',
  },
  {
    id: 'numero_expediente_laboral',
    pregunta: '¿Cuál es el número del expediente del proceso laboral?',
    textoAyuda:
      'Busca este número en la sentencia o en los documentos del proceso ante la Junta o Tribunal Laboral.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: 2024/89456',
  },
  {
    id: 'domicilio_quejoso',
    pregunta: '¿Cuál es tu dirección completa?',
    textoAyuda:
      'Escribe tu domicilio donde te notificarán los resultados del amparo: calle, número, colonia, ciudad, estado y código postal.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Avenida López de Vega #234, Col. Del Valle, México, CDMX, CP 03100',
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
    placeholder: 'Ejemplo: roberto.mendoza@gmail.com',
  },
];
