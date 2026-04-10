// Formulario: Denuncia ante Ministerio Público

import type { CampoFormulario } from '@/types/formulario';
import { ESTADOS_MEXICO } from '../estados-mexico';

export const formularioDenunciaMP: CampoFormulario[] = [
  {
    id: 'nombre_denunciante',
    pregunta: '¿Cuál es tu nombre completo?',
    textoAyuda:
      'Escribe tu nombre tal como aparece en tu identificación oficial (INE o pasaporte). Incluye tus dos apellidos.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: María López García',
  },
  {
    id: 'nombre_denunciado',
    pregunta: '¿Sabes quién lo hizo? Escribe su nombre o pon "No sé quién fue".',
    textoAyuda:
      'Si conoces a la persona, escribe su nombre completo. Si no sabes quién fue, escribe "No sé quién fue" y describe cómo se veía si es posible.',
    tipo: 'texto',
    requerido: true,
    placeholder: 'Ejemplo: Juan Pérez Martínez / No sé quién fue',
  },
  {
    id: 'tipo_delito',
    pregunta: '¿Qué te hicieron?',
    textoAyuda:
      'Selecciona la opción que mejor describa lo que pasó. Si no estás seguro(a), elige la más parecida.',
    tipo: 'select',
    requerido: true,
    opciones: [
      { valor: 'robo', etiqueta: 'Me robaron algo' },
      { valor: 'asalto', etiqueta: 'Me asaltaron (con violencia o amenazas)' },
      { valor: 'fraude', etiqueta: 'Me engañaron para quitarme dinero o bienes (fraude)' },
      { valor: 'amenazas', etiqueta: 'Me amenazaron' },
      { valor: 'lesiones', etiqueta: 'Me golpearon o lastimaron' },
      { valor: 'dano_propiedad', etiqueta: 'Dañaron mis cosas o mi propiedad' },
      { valor: 'extorsion', etiqueta: 'Me extorsionaron (me pidieron dinero a cambio de no hacerme daño)' },
      { valor: 'abuso_confianza', etiqueta: 'Abuso de confianza (alguien se quedó con algo que le presté o confié)' },
      { valor: 'despojo', etiqueta: 'Me quitaron mi casa, terreno o propiedad' },
      { valor: 'otro', etiqueta: 'Otro delito' },
    ],
  },
  {
    id: 'fecha_hechos',
    pregunta: '¿Cuándo pasó?',
    textoAyuda:
      'Pon la fecha en que ocurrieron los hechos. Si no recuerdas el día exacto, pon la fecha más cercana que recuerdes.',
    tipo: 'fecha',
    requerido: true,
    placeholder: 'Ejemplo: 2025-03-15',
  },
  {
    id: 'hora_aproximada',
    pregunta: '¿A qué hora aproximadamente pasó?',
    textoAyuda:
      'Escribe la hora aproximada. No tiene que ser exacta, pero ayuda a la investigación.',
    tipo: 'texto',
    requerido: false,
    placeholder: 'Ejemplo: Como a las 3 de la tarde / Entre las 10 y 11 de la noche',
  },
  {
    id: 'lugar_hechos',
    pregunta: '¿Dónde pasó? Escribe la dirección o el lugar.',
    textoAyuda:
      'Escribe la dirección lo más completa posible: calle, número, colonia, ciudad y estado. Si no sabes la dirección exacta, describe el lugar (por ejemplo: "en la esquina del Oxxo de la calle Juárez").',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: Calle Hidalgo #45, Col. Centro, Guadalajara, Jalisco / En el estacionamiento del centro comercial Plaza del Sol',
  },
  {
    id: 'estado',
    pregunta: '¿En qué estado de la República pasó?',
    textoAyuda:
      'Selecciona el estado donde ocurrieron los hechos. La denuncia se presenta ante la Fiscalía de ese estado.',
    tipo: 'select',
    requerido: true,
    opciones: ESTADOS_MEXICO.map((e) => ({
      valor: e.id,
      etiqueta: e.nombre,
    })),
  },
  {
    id: 'narracion_hechos',
    pregunta: 'Cuéntanos con tus palabras qué fue lo que pasó.',
    textoAyuda:
      'Escribe todo lo que recuerdes: qué pasó primero, qué pasó después, quién estaba, qué dijeron. No te preocupes por usar palabras legales, solo cuenta tu historia.',
    tipo: 'textarea',
    requerido: true,
    placeholder:
      'Ejemplo: El viernes 15 de marzo, como a las 3 de la tarde, iba caminando por la calle Hidalgo cuando un hombre se me acercó con un cuchillo y me quitó mi celular y mi cartera. Salió corriendo hacia la avenida principal...',
  },
  {
    id: 'testigos',
    pregunta: '¿Alguien más vio lo que pasó? ¿Sabes cómo se llaman?',
    textoAyuda:
      'Si hubo personas que vieron lo que pasó, escribe sus nombres. Si no sabes sus nombres, descríbelos (por ejemplo: "el señor de la tienda"). Si no hubo testigos, escribe "No hubo testigos".',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Mi vecina Luisa Hernández vio todo desde su ventana / No hubo testigos',
  },
  {
    id: 'evidencias',
    pregunta: '¿Tienes pruebas de lo que pasó? (fotos, videos, mensajes, recibos, etc.)',
    textoAyuda:
      'Describe qué pruebas tienes. No tienes que subirlas ahora, solo dinos qué tienes para mencionarlas en la denuncia.',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Tengo fotos de los golpes, capturas de pantalla de los mensajes de amenaza, y el video de la cámara de seguridad de la tienda',
  },
  {
    id: 'lesiones',
    pregunta: '¿Resultaste herido(a) o lastimado(a)?',
    textoAyuda:
      'Si te lastimaron, describe tus lesiones. Si fuiste al doctor, menciónalo. Si no te pasó nada físicamente, escribe "No tuve lesiones".',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Me golpearon en la cara y tuve un moretón en el ojo. Fui al hospital y me dieron una constancia médica / No tuve lesiones',
  },
  {
    id: 'denuncia_previa',
    pregunta: '¿Ya habías denunciado esto antes o es la primera vez?',
    textoAyuda:
      'Si ya fuiste al Ministerio Público o llamaste al 911 por este mismo caso, cuéntanos. Si es la primera vez que denuncias, solo escribe "Es la primera vez".',
    tipo: 'textarea',
    requerido: false,
    placeholder:
      'Ejemplo: Ya fui al MP pero no me quisieron tomar la denuncia / Llamé al 911 y vinieron pero no pasó nada / Es la primera vez',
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
