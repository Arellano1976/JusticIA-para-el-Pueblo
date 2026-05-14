"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "¿Necesitamos estar de acuerdo los dos para tramitar el divorcio?",
    a: "Sí. El divorcio voluntario requiere que ambas partes estén de acuerdo. Si uno no quiere divorciarse, el proceso es diferente (divorcio contencioso). Escríbenos por WhatsApp si tu caso es así.",
  },
  {
    q: "¿Tenemos que ir al juzgado de todas formas?",
    a: "Sí, el juez debe aprobar el convenio. Pero con este documento ya llevas el escrito formal listo, lo que reduce el tiempo en el juzgado y evita que te lo rechacen por formato.",
  },
  {
    q: "¿Qué pasa si tenemos hijos o bienes en común?",
    a: "El formulario incluye secciones para acuerdos de pensión, guarda y custodia, y bienes. La IA los incorpora en el convenio regulador.",
  },
  {
    q: "¿Puedo editar el documento después de descargarlo?",
    a: "Sí. Recibes el archivo en Word (.docx) para que puedas revisar o ajustar los acuerdos antes de presentarlo.",
  },
  {
    q: "¿Es seguro pagar aquí?",
    a: "Sí. El pago es procesado por Stripe, la misma plataforma que usan Amazon y Google. Nosotros nunca vemos tus datos de tarjeta.",
  },
];

export default function LPDivorcioVoluntario() {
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
            📝 Sin abogado · Sin filas · Sin trámites
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Tramita tu Divorcio Voluntario HOY — el convenio listo en 10 minutos
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            La IA redacta el convenio regulador con todos los acuerdos: hijos, bienes y pensión. Con el formato correcto para el juzgado de tu estado. Solo $998 MXN.
          </p>
          <Link
            href="/escribir/divorcio-voluntario"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-azul-marino font-bold text-lg hover:bg-white/90 transition-colors min-h-[56px] mb-4"
          >
            Quiero mi convenio ahora →
          </Link>
          <p className="text-sm text-white/60">
            🔒 Pago seguro con Stripe · Descarga inmediata · +500 documentos generados
          </p>
          {/* Video próximamente */}
          <div className="mt-10 aspect-video bg-black/60 rounded-xl flex flex-col items-center justify-center max-w-2xl mx-auto gap-3">
            <span className="text-white text-4xl">🎬</span>
            <span className="text-white text-base font-medium">Video explicativo próximamente</span>
            <span className="text-white/50 text-sm">Mientras tanto, escríbenos por WhatsApp si tienes dudas</span>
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
              { numero: "$998", label: "Precio fijo, sin sorpresas" },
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
              "Los dos quieren divorciarse pero no saben cómo hacer el convenio",
              "Un abogado les pidió $8,000 'solo por los papeles'",
              "Fueron al juzgado y les dijeron que el escrito no tenía el formato correcto",
              "Llevan meses separados pero siguen casados legalmente por no saber cómo",
              "No saben qué cláusulas incluir para los hijos o los bienes",
            ].map((pain) => (
              <li key={pain} className="flex items-start gap-3 text-gris-700">
                <span className="text-red-500 mt-0.5 flex-shrink-0">❌</span>
                {pain}
              </li>
            ))}
          </ul>
          <p className="text-rojo-patrio font-semibold text-center mb-8">
            Cada mes que esperan siguen unidos legalmente — con todo lo que eso implica.
          </p>
          <div className="text-center">
            <Link
              href="/escribir/divorcio-voluntario"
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
                  ["Precio", "$5,000–$15,000 MXN", "$998 MXN"],
                  ["Tiempo de espera", "1–3 semanas", "10 minutos"],
                  ["Disponibilidad", "Lunes a viernes", "24/7 desde tu celular"],
                  ["Convenio con hijos y bienes", "Depende del abogado", "✅ Incluido en el formulario"],
                  ["Formato aceptado por el juzgado", "No garantizado", "✅ Optimizado por estado"],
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
                desc: "Te pedimos los datos de ambos: bienes, hijos, acuerdos de pensión y custodia. Sin tecnicismos legales.",
              },
              {
                icon: "🤖",
                title: "La IA redacta el convenio",
                desc: "El sistema genera el convenio regulador completo con los artículos del Código Familiar de tu estado en menos de 1 minuto.",
              },
              {
                icon: "📥",
                title: "Descarga y presenta",
                desc: "Recibes el archivo Word y PDF listos para firmar y presentar ante el Juez del Registro Civil o Juzgado Familiar.",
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
            Si el convenio no cumple con el formato requerido por el juzgado de tu estado, te devolvemos el dinero. Sin preguntas.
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
                text: "El abogado nos pedía $12,000 entre los dos. Aquí lo hicimos en 20 minutos por $998 y el juez lo aprobó sin problema.",
                author: "— Carlos y Sofía, Jalisco",
              },
              {
                text: "Incluimos el acuerdo de custodia y pensión para nuestros hijos. Todo quedó en el convenio correctamente.",
                author: "— Fernanda R., CDMX",
              },
              {
                text: "Ya llevábamos 2 años separados sin divorciarnos por el costo. En un día resolvimos lo que habíamos postergado tanto.",
                author: "— Miguel A., Monterrey",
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
          <h2 className="text-white text-3xl font-bold mb-4">Tu convenio de divorcio en 10 minutos</h2>
          <p className="text-white/70 mb-8">$998 MXN · Pago único · Sin suscripción</p>
          <Link
            href="/escribir/divorcio-voluntario"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-azul-marino font-bold text-lg hover:bg-white/90 transition-colors min-h-[56px]"
          >
            Hacer mi convenio ahora →
          </Link>
          <p className="text-white/50 text-sm mt-4">🔒 Pago seguro · Descarga inmediata · Garantía de devolución</p>
        </div>
      </section>

      {/* ── Sticky footer mobile ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-azul-marino px-4 py-3 pb-4 flex items-center justify-between gap-4">
        <span className="text-white text-sm">Divorcio voluntario — $998 MXN</span>
        <Link
          href="/escribir/divorcio-voluntario"
          className="bg-white text-azul-marino text-sm font-semibold px-4 py-2 rounded-xl flex-shrink-0"
        >
          Comenzar ahora →
        </Link>
      </div>
    </div>
  );
}
