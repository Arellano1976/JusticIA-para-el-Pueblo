"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "¿Cuál es la diferencia entre denuncia y querella?",
    a: "La denuncia la puede presentar cualquier persona aunque no sea la víctima. La querella solo la puede presentar el directamente afectado y es obligatoria para ciertos delitos como robo entre familiares, fraude o daño en propiedad ajena.",
  },
  {
    q: "¿Cómo sé si debo presentar denuncia o querella?",
    a: "El formulario te ayuda a identificarlo. En general: si el delito es robo entre familiares, fraude, amenazas o daño en propiedad privada → querella. Si es delito de oficio (secuestro, violación, homicidio) → denuncia.",
  },
  {
    q: "¿Este documento es válido ante el Ministerio Público?",
    a: "Sí. La querella incluye los artículos del Código Penal de tu estado y el formato estándar aceptado por las Fiscalías mexicanas.",
  },
  {
    q: "¿Puedo editar el documento después de descargarlo?",
    a: "Sí. Recibes el archivo en Word (.docx) para que puedas hacer ajustes antes de presentarlo.",
  },
  {
    q: "¿Es seguro pagar aquí?",
    a: "Sí. El pago es procesado por Stripe, la misma plataforma que usan Amazon y Google. Nosotros nunca vemos tus datos de tarjeta.",
  },
];

export default function LPQuerellaPenal() {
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
            ⚖️ Sin abogado · Sin filas · Sin trámites
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Presenta tu Querella Penal HOY — redactada por IA en 10 minutos
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Robo, fraude, amenazas, daño en propiedad. La IA redacta tu querella con los artículos correctos del Código Penal de tu estado. Solo $249 MXN.
          </p>
          <Link
            href="/escribir/querella"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-azul-marino font-bold text-lg hover:bg-white/90 transition-colors min-h-[56px] mb-4"
          >
            Quiero mi querella ahora →
          </Link>
          <p className="text-sm text-white/60">
            🔒 Pago seguro con Stripe · Descarga inmediata · +500 documentos generados
          </p>
          <div className="mt-10 aspect-video rounded-xl overflow-hidden max-w-2xl mx-auto shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/vdrYjE5Sqyg?rel=0&modestbranding=1"
              title="Cómo presentar una querella penal"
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
              { numero: "$249", label: "Precio fijo, sin sorpresas" },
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
              "Te robaron, te estafaron o te amenazaron y no sabes cómo proceder legalmente",
              "Fuiste al MP y te dijeron que necesitas un escrito formal, no solo tu declaración",
              "Un abogado te pidió $3,000 solo para redactar la querella",
              "No sabes si debes presentar denuncia o querella — ni qué artículos aplican",
              "Llevas semanas sin actuar y el culpable sigue sin consecuencias",
            ].map((pain) => (
              <li key={pain} className="flex items-start gap-3 text-gris-700">
                <span className="text-red-500 mt-0.5 flex-shrink-0">❌</span>
                {pain}
              </li>
            ))}
          </ul>
          <p className="text-rojo-patrio font-semibold text-center mb-8">
            Sin querella formal, el MP no puede actuar. El tiempo corre en tu contra.
          </p>
          <div className="text-center">
            <Link
              href="/escribir/querella"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border-2 border-azul-marino text-azul-marino font-semibold hover:bg-azul-marino hover:text-white transition-colors min-h-[48px]"
            >
              Resolver esto en 10 minutos →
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
                  ["Precio", "$2,000–$5,000 MXN", "$249 MXN"],
                  ["Tiempo de espera", "3–7 días", "10 minutos"],
                  ["Disponibilidad", "Lunes a viernes", "24/7 desde tu celular"],
                  ["Identifica denuncia vs querella", "Depende del abogado", "✅ Automático"],
                  ["Artículos Código Penal correctos", "No garantizado", "✅ Por estado"],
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
                title: "Responde las preguntas",
                desc: "Describes qué pasó, quién lo hizo, cuándo y dónde. El sistema identifica si es querella o denuncia automáticamente.",
              },
              {
                icon: "🤖",
                title: "La IA redacta tu querella",
                desc: "Genera el escrito formal con los artículos del Código Penal de tu estado y el formato correcto para la Fiscalía.",
              },
              {
                icon: "📥",
                title: "Descarga y presenta",
                desc: "Recibes Word y PDF listos para presentar en el Ministerio Público o Fiscalía de tu municipio.",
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
            Si tu querella no cumple con el formato requerido por la Fiscalía de tu estado, te devolvemos el dinero. Sin preguntas.
          </p>
        </div>
      </section>

      {/* ── Testimonios ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-10">
            Lo que dicen quienes ya la usaron
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: "Me robaron el coche y no sabía ni por dónde empezar. En 15 minutos tuve la querella lista y la presenté ese mismo día.",
                author: "— Jorge T., Jalisco",
              },
              {
                text: "Me estafaron y el abogado me pedía $4,000 solo para redactar. Aquí lo hice por $249 y funcionó perfectamente.",
                author: "— Sandra P., CDMX",
              },
              {
                text: "No sabía si era denuncia o querella. El sistema me explicó la diferencia y generó el documento correcto.",
                author: "— Ernesto V., Monterrey",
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
          <h2 className="text-white text-3xl font-bold mb-4">Tu querella lista en 10 minutos</h2>
          <p className="text-white/70 mb-8">$249 MXN · Pago único · Sin suscripción</p>
          <Link
            href="/escribir/querella"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-azul-marino font-bold text-lg hover:bg-white/90 transition-colors min-h-[56px]"
          >
            Hacer mi querella ahora →
          </Link>
          <p className="text-white/50 text-sm mt-4">🔒 Pago seguro · Descarga inmediata · Garantía de devolución</p>
        </div>
      </section>

      {/* ── Sticky footer mobile ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-azul-marino px-4 py-3 pb-4 flex items-center justify-between gap-4">
        <span className="text-white text-sm">Querella penal — $249 MXN</span>
        <Link
          href="/escribir/querella"
          className="bg-white text-azul-marino text-sm font-semibold px-4 py-2 rounded-xl flex-shrink-0"
        >
          Comenzar ahora →
        </Link>
      </div>
    </div>
  );
}
