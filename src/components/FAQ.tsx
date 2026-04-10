"use client";

import { useState } from "react";

interface PreguntaFAQ {
  pregunta: string;
  respuesta: string;
}

const preguntasFrecuentes: PreguntaFAQ[] = [
  {
    pregunta: "¿Necesito abogado para presentar este documento?",
    respuesta:
      "En muchos casos no. Hay documentos que puedes presentar tú mismo(a), como una denuncia ante el Ministerio Público o una demanda de alimentos. Sin embargo, para trámites más complejos como un amparo, te recomendamos consultar con un abogado. Tu documento generado aquí te sirve como base. Si prefieres, puedes pedir el apoyo de nuestros Abogados Especialistas para que te asesoren (con costo adicional).",
  },
  {
    pregunta: "¿Dónde presento el documento que generé?",
    respuesta:
      "Depende del tipo de documento. Las denuncias se presentan en la Fiscalía o Ministerio Público más cercano. Las demandas familiares en el Juzgado Familiar de tu distrito judicial. Los amparos en el Juzgado de Distrito. En cada documento generado te indicamos dónde presentarlo.",
  },
  {
    pregunta: "¿Qué pasa si me equivoco en algún dato?",
    respuesta:
      "No te preocupes. Puedes descargar tu documento en Word y editarlo antes de presentarlo. Si necesitas cambiar algo importante, también puedes volver a llenar el formulario y generar un nuevo documento.",
  },
  {
    pregunta: "¿Cuánto tarda el juzgado en resolver?",
    respuesta:
      "Los tiempos varían según el tipo de trámite y la carga de trabajo del juzgado. Una demanda de alimentos puede resolverse en semanas si hay acuerdo, o en meses si hay juicio. Una denuncia penal depende de la investigación. Un amparo tiene plazos legales definidos.",
  },
  {
    pregunta: "¿Es lo mismo una denuncia que una demanda?",
    respuesta:
      "No. La denuncia es para reportar un delito (robo, amenazas, fraude) ante el Ministerio Público. La demanda es para pedir algo a un juez (pensión alimenticia, divorcio, pago de una deuda). Son trámites diferentes ante autoridades diferentes.",
  },
  {
    pregunta: "¿Puedo modificar el documento antes de presentarlo?",
    respuesta:
      "Sí. Al pagar recibes el documento en formato Word (.docx) que puedes editar libremente en tu computadora o celular antes de imprimirlo y presentarlo.",
  },
];

export function FAQ() {
  const [abierta, setAbierta] = useState<number | null>(null);

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="space-y-3">
        {preguntasFrecuentes.map((faq, index) => (
          <div
            key={index}
            className="border border-gris-200 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setAbierta(abierta === index ? null : index)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gris-50 transition-colors"
            >
              <span className="text-base font-medium text-gris-800 pr-4">
                {faq.pregunta}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`flex-shrink-0 text-gris-400 transition-transform duration-200 ${
                  abierta === index ? "rotate-180" : ""
                }`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {abierta === index && (
              <div className="px-4 pb-4">
                <p className="text-sm text-gris-600 leading-relaxed">
                  {faq.respuesta}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
