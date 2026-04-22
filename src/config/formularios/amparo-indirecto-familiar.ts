// Formulario: Amparo Indirecto en Materia Familiar

import type { CampoFormulario } from '@/types/formulario';

export const formularioAmparoIndirectoFamiliar: CampoFormulario[] = [
  {
    id: 'nombre_quejoso',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu identificación oficial (INE o pasaporte). Incluye tus dos apellidos. Eres la persona que estás presentando el amparo.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Patricia Ramírez Sánchez',
  },
  {
    id: 'autoridad_responsable',
    pregunta: '¿Cuál es el nombre y cargo de la autoridad que está violando tus derechos?',
    textoAyuda:
      'Escribe quién es el juez o autoridad que dictó la decisión que crees es injusta. Incluye su nombre si lo sabes, o su cargo y el juzgado.',
    tipo: 'texto',
    requerido: true,
    placeholder:
      'Ejemplo: Jueza Familiar del Juzgado Familiar No. 7 de la Ciudad de México / Juez de lo Familiar en Turno',
  },
  {
    id: 'acto_reclamado',
    pregunta: '¿Cuál es la sentencia o decisión judicial que estás impugnando?',
    textoAyuda:
      'Describe la sentencia, orden o resolución del juez que crees es injusta. Por ejemplo: una decisión sobre custodia, pensión, herencia, etc.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: La sentencia de divorcio de fecha 20 de febrero de 2025 en la que se otorgó la custodia de mis hijos a mi ex pareja, sin considerar que yo soy quien mejor los cuidaba / La resolución que negó mi pensión alimenticia',
  },
  {
    id: 'derechos_violados',
    pregunta: '¿Cuáles de tus derechos crees que fueron violados?',
    textoAyuda:
      'Describe los derechos que el juez violó. Por ejemplo: derecho a ser escuchado, derecho a la defensa, derecho a la custodia de los hijos, derechos de los menores, etc.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Me violaron mi derecho a ser escuchado porque el juez no permitió que presentara todas mis pruebas / Se violó el derecho de mis hijos a estar con su padre / Se violó mi derecho a la defensa porque mi abogado no pudo comparecer en la audiencia',
  },
  {
    id: 'antecedentes',
    pregunta: '¿Cuáles fueron los hechos en el proceso familiar?',
    textoAyuda:
      'Cuéntanos brevemente qué pasó: de qué trata el caso (divorcio, custodia, pensión, etc.) y cómo llegó a la sentencia que ahora estás impugnando.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Iniciamos un proceso de divorcio el año pasado. Mi ex pareja pidió la custodia de los hijos aunque ella pasa la mayor parte del tiempo trabajando. Yo soy quien los lleva a la escuela, los cuida cuando están enfermos, y paso más tiempo con ellos. El juez le dio la custodia sin considerar que...',
  },
  {
    id: 'conceptos_violacion',
    pregunta: '¿Por qué crees que la sentencia es injusta?',
    textoAyuda:
      'Explica por qué crees que el juez cometió un error. No necesita ser con palabras legales exactas, cuéntalo como lo entiendas.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Es injusto porque el juez dijo que se basa en el "bienestar de los menores" pero no consideró que yo paso más tiempo con ellos. / El juez no escuchó a los menores ni preguntó qué querían ellos. / Hay pruebas de que mi ex pareja no puede cuidarlos adecuadamente pero el juez las ignoró.',
  },
  {
    id: 'numero_expediente_familiar',
    pregunta: '¿Cuál es el número del expediente del proceso familiar?',
    textoAyuda:
      'Busca este número en la sentencia o documentos del proceso. Generalmente aparece en la primera página.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: 2024/123456',
  },
  {
    id: 'domicilio_quejoso',
    pregunta: '¿Cuál es tu dirección completa?',
    textoAyuda:
      'Escribe tu domicilio donde te notificarán los resultados del amparo: calle, número, colonia, ciudad, estado y código postal.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Calle Morelos #456, Apto. 3A, Col. Roma, México, CDMX, CP 06700',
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
    placeholder: 'Ejemplo: patricia.ramirez@gmail.com',
  },
];
