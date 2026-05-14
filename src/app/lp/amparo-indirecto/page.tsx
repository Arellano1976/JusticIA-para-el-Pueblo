"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "¿Qué actos puedo combatir con el amparo indirecto?",
    a: "Órdenes de aprehensión, autos de vinculación a proceso, negativas de libertad condicional, actos de cualquier autoridad que violen tus derechos constitucionales fuera de juicio o al inicio de uno.",
  },
  {
    q: "¿Necesito saber de leyes para llenar el formulario?",
    a: "No. Te pedimos que describas qué acto cometió la autoridad, cuándo y cuál es tu situación. La IA identifica los preceptos violados y redacta los conceptos de violación.",
  },
  {
    q: "¿Dónde se presenta el amparo indirecto?",
    a: "Ante el Juzgado de Distrito en la materia correspondiente (penal, civil o laboral) de tu ciudad. El documento ya viene con la denominación correcta del juzgado competente según tu estado.",
  },
  {
    q: "¿Puedo editar el documento después de descargarlo?",
    a: "Sí. Recibes el archivo en Word (.docx). El amparo es un documento complejo — te recomendamos revisarlo con un abogado antes de presentarlo si tu caso es urgente.",
  },
  {
    q: "¿Es seguro pagar aquí?",
    a: "Sí. El pago es procesado por Stripe, la misma plataforma que usan Amazon y Google. Nosotros nunca vemos tus datos de tarjeta.",
  },
];

export default function LPAmparoIndirecto() {
  const [faqAbierta, setFaqAbierta] = useState<number | null>(null);

  return (
    <div className="pb-24 md:pb-0">
      {/* ── Mini-header ── */}
      <div className="sticky top-0 z-40 bg-white shadow-sm px-4 py-3 flex justify-between items-center">
        <span className="font-bold text-azul-marino text-sm">JusticIA para el Pueblo</span>
        <a
          href="https://wa.me/523311018309"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-green-700 transition-colors"
        >
          📲 WhatsApp: 33 1101 8309
        </a>
      </div>

      {/* ── Hero ── */}
      <section className="bg-azul-marino text-white py-16 md:py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-rojo-patrio text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            🏛️ Defiende tus derechos constitucionales
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Amparo Indirecto redactado por IA — detén el acto de autoridad HOY
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Orden de aprehensión, vinculación a proceso, actos inconstitucionales. La IA redacta tu amparo con los conceptos de violación correctos para el Juzgado de Distrito de tu estado. $1,798 MXN.
          </p>
          <Link
            href="/escribir/amparo-indirecto-penal"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-azul-marino font-bold text-lg hover:bg-white/90 transition-colors min-h-[56px] mb-4"
          >
            Quiero mi amparo ahora →
          </Link>
          <p className="text-sm text-white/60">
            🔒 Pago seguro con Stripe · Descarga inmediata · +500 documentos generados
          </p>
          <div className="mt-10 aspect-video rounded-xl overflow-hidden max-w-2xl mx-auto shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/e3Qdbs8sN6c?rel=0&modestbranding=1"
              title="Cómo tramitar un amparo indirecto penal"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* ── Prueba social ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-12">
            Ya ayudamos a cientos de mexicanos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { numero: "500+", label: "Documentos generados" },
              { numero: "10 min", label: "Tiempo promedio" },
              { numero: "$1,798", label: "Precio fijo, sin sorpresas" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold text-azul-marino mb-1">{stat.numero}</div>
                <div className="text-gris-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Agitar ── */}
      <section className="bg-gris-50 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-8">
            ¿Te ha pasado esto?
          </h2>
          <ul className="space-y-4 mb-8">
            {[
              "Hay una orden de aprehensión o tu familiar fue vinculado a proceso injustamente",
              "Un abogado te pidió $15,000 solo por redactar el amparo",
              "No entiendes qué son los 'conceptos de violación' ni cómo redactarlos",
              "El amparo tiene plazos muy cortos y no sabes por dónde empezar",
              "Llevas días buscando abogado y el tiempo se acaba",
            ].map((pain) => (
              <li key={pain} className="flex items-start gap-3 text-gris-700">
                <span className="text-red-500 mt-0.5 flex-shrink-0">❌</span>
                {pain}
              </li>
            ))}
          </ul>
          <p className="text-rojo-patrio font-semibold text-center mb-8">
            El amparo tiene plazos de 15 días. Cada hora sin actuar es una puerta que se cierra.
          </p>
          <div className="text-center">
            <Link
              href="/escribir/amparo-indirecto-penal"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border-2 border-azul-marino text-azul-marino font-semibold hover:bg-azul-marino hover:text-white transition-colors min-h-[48px]"
            >
              Empezar mi amparo ahora →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Tabla comparativa ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-10">
            ¿Abogado o JusticIA?
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gris-200 rounded-xl overflow-hidden">
              <thead>
                <tr>
                  <th className="text-left px-4 py-3 bg-gris-50 text-gris-700 font-semibold">Característica</th>
                  <th className="text-center px-4 py-3 bg-gris-50 text-gris-700 font-semibold">Abogado tradicional</th>
                  <th className="text-center px-4 py-3 bg-azul-marino text-white font-semibold">JusticIA para el Pueblo</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Precio del escrito", "$10,000–$25,000 MXN", "$1,798 MXN"],
                  ["Tiempo de entrega", "2–5 días", "Menos de 1 hora"],
                  ["Disponibilidad", "Lunes a viernes", "24/7 desde tu celular"],
                  ["Conceptos de violación", "Depende del abogado", "✅ Redactados por IA"],
                  ["Juzgado de Distrito correcto", "No garantizado", "✅ Identificado por estado"],
                  ["Archivo Word editable", "❌", "✅ Incluido"],
                ].map(([feature, abogado, justicia]) => (
                  <tr key={feature} className="border-t border-gris-200">
                    <td className="px-4 py-3 text-gris-700 font-medium">{feature}</td>
                    <td className="px-4 py-3 text-center text-gris-500">{abogado}</td>
                    <td className="px-4 py-3 text-center text-azul-marino font-semibold bg-azul-marino/5">{justicia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Cómo funciona ── */}
      <section className="bg-gris-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-10">
            Tan fácil como llenar un pequeño formulario
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "📝",
                title: "Describe el acto de autoridad",
                desc: "Explicas qué hizo la autoridad, cuándo y qué derechos constitucionales violó. Sin tecnicismos — el sistema los traduce.",
              },
              {
                icon: "🤖",
                title: "La IA redacta el amparo",
                desc: "Genera el escrito con conceptos de violación, autoridades responsables, acto reclamado y preceptos violados, según el Juzgado de Distrito de tu estado.",
              },
              {
                icon: "📥",
                title: "Descarga y presenta",
                desc: "Recibes Word y PDF. Preséntalo en el Juzgado de Distrito correspondiente antes de que venza el plazo de 15 días.",
              },
            ].map((step) => (
              <div key={step.title} className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-lg font-semibold text-gris-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gris-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Garantía ── */}
      <section className="bg-rojo-patrio text-white py-16 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="text-6xl mb-4">🛡️</div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Garantía de satisfacción</h2>
          <p className="text-white/90">
            Si el escrito de amparo no cumple con el formato requerido por el Juzgado de Distrito de tu estado, te devolvemos el dinero. Sin preguntas.
          </p>
        </div>
      </section>

      {/* ── Testimonios ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-10">
            Lo que dicen quienes ya lo usaron
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: "Mi hermano tenía una orden de aprehensión. El abogado pedía $20,000. Aquí obtuvimos el amparo por $1,798 y nos dio tiempo de buscar representación legal.",
                author: "— Familia H., Jalisco",
              },
              {
                text: "El escrito venía con todos los conceptos de violación correctos y la autoridad responsable bien identificada. El juez lo admitió.",
                author: "— Rodrigo S., CDMX",
              },
              {
                text: "No entendía nada del proceso de amparo. El formulario me guió paso a paso y en 20 minutos tuve el escrito completo.",
                author: "— Cecilia M., Monterrey",
              },
            ].map((t) => (
              <div key={t.author} className="border border-gris-200 rounded-2xl p-6">
                <div className="text-yellow-400 mb-3">⭐⭐⭐⭐⭐</div>
                <p className="text-gris-700 text-sm mb-4">&ldquo;{t.text}&rdquo;</p>
                <p className="text-gris-500 text-sm font-medium">{t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-gris-50 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-10">
            Preguntas frecuentes
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setFaqAbierta(faqAbierta === i ? null : i)}
                  className="w-full bg-white border border-gris-200 rounded-xl px-5 py-4 flex justify-between items-center text-left hover:bg-gris-50 transition-colors"
                >
                  <span className="font-semibold text-gris-900 pr-4">{faq.q}</span>
                  <span className="text-gris-400 text-xl flex-shrink-0">{faqAbierta === i ? "−" : "+"}</span>
                </button>
                {faqAbierta === i && (
                  <div className="bg-white border border-t-0 border-gris-200 rounded-b-xl px-5 py-4 -mt-1">
                    <p className="text-sm text-gris-600">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="bg-azul-marino py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-white text-3xl font-bold mb-4">Tu amparo listo antes de que venza el plazo</h2>
          <p className="text-white/70 mb-8">$1,798 MXN · Pago único · Sin suscripción</p>
          <Link
            href="/escribir/amparo-indirecto-penal"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-azul-marino font-bold text-lg hover:bg-white/90 transition-colors min-h-[56px]"
          >
            Hacer mi amparo ahora →
          </Link>
          <p className="text-white/50 text-sm mt-4">🔒 Pago seguro · Descarga inmediata · Garantía de devolución</p>
        </div>
      </section>

      {/* ── Sticky footer mobile ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-azul-marino px-4 py-3 pb-4 flex items-center justify-between gap-4">
        <span className="text-white text-sm">Amparo indirecto — $1,798 MXN</span>
        <Link
          href="/escribir/amparo-indirecto-penal"
          className="bg-white text-azul-marino text-sm font-semibold px-4 py-2 rounded-xl flex-shrink-0"
        >
          Comenzar ahora →
        </Link>
      </div>
    </div>
  );
}
