"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "¿Necesito tener conocimientos legales?",
    a: "No. Solo necesitas describir qué pasó. El sistema hace la parte legal por ti.",
  },
  {
    q: "¿Este documento es válido ante el Ministerio Público?",
    a: "Sí. El documento incluye los artículos del Código Penal de tu estado y el formato estándar aceptado por los juzgados mexicanos.",
  },
  {
    q: "¿Qué pasa si el MP no lo acepta?",
    a: "Te devolvemos el dinero completo. Nuestro compromiso es que tu documento funcione.",
  },
  {
    q: "¿Puedo editar el documento después de descargarlo?",
    a: "Sí. Recibes el archivo en Word (.docx) para que puedes hacer ajustes antes de imprimir.",
  },
  {
    q: "¿Es seguro pagar aquí?",
    a: "Sí. El pago es procesado por Stripe, la misma plataforma que usan Amazon y Google. Nosotros nunca vemos tus datos de tarjeta.",
  },
];

// Video ID del video de denuncia-mp
const VIDEO_ID = "vdrYjE5Sqyg";

function LazyYouTube({ videoId }: { videoId: string }) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`}
        title="Cómo hacer tu denuncia ante el Ministerio Público"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    );
  }

  return (
    <button
      onClick={() => setActive(true)}
      className="relative w-full h-full group"
      aria-label="Reproducir video"
    >
      {/* Thumbnail via YouTube */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt="Vista previa del video"
        className="w-full h-full object-cover"
        loading="lazy"
      />
      {/* Play button overlay */}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="bg-red-600 rounded-full w-16 h-16 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
          <svg className="w-7 h-7 text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

export default function LPDenunciaSinAbogado() {
  return (
    <div className="pb-24 md:pb-0">
      {/* ── SECCIÓN 0 — Mini-header ── */}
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

      {/* ── SECCIÓN 1 — Hero ── */}
      <section className="bg-azul-marino text-white py-16 md:py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-rojo-patrio text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            🔴 Sin abogado · Sin filas · Sin trámites
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Haz tu denuncia ante el Ministerio Público HOY — sin abogado y desde tu celular
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            En 10 minutos tienes tu denuncia lista, redactada por IA con los artículos correctos de tu estado. Solo $249 MXN.
          </p>
          <Link
            href="/escribir/denuncia-mp"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-azul-marino font-bold text-lg hover:bg-white/90 transition-colors min-h-[56px] mb-4"
          >
            Quiero mi denuncia ahora →
          </Link>
          <p className="text-sm text-white/60">
            🔒 Pago seguro con Stripe · Descarga inmediata · +500 documentos generados
          </p>
          <div className="mt-10 aspect-video rounded-xl overflow-hidden max-w-2xl mx-auto shadow-2xl">
            <LazyYouTube videoId={VIDEO_ID} />
          </div>
        </div>
      </section>

      {/* ── SECCIÓN 2 — Prueba social ── */}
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

      {/* ── SECCIÓN 3 — Agitar ── */}
      <section className="bg-gris-50 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-8">
            ¿Te ha pasado esto?
          </h2>
          <ul className="space-y-4 mb-8">
            {[
              "Fuiste al MP y te dijeron que volvieras mañana",
              "Un abogado te pidió $3,000 solo por redactar la denuncia",
              "No sabes qué artículos del Código Penal aplican a tu caso",
              "Escribiste la denuncia a mano y te la rechazaron por el formato",
              "Llevas semanas sin hacer nada porque no sabes cómo empezar",
            ].map((pain) => (
              <li key={pain} className="flex items-start gap-3 text-gris-700">
                <span className="text-red-500 mt-0.5 flex-shrink-0">❌</span>
                {pain}
              </li>
            ))}
          </ul>
          <p className="text-rojo-patrio font-semibold text-center mb-8">
            Cada día que esperas, el agresor sigue libre. La justicia no va a llegar sola.
          </p>
          <div className="text-center">
            <Link
              href="/escribir/denuncia-mp"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border-2 border-azul-marino text-azul-marino font-semibold hover:bg-azul-marino hover:text-white transition-colors min-h-[48px]"
            >
              Resolver esto en 10 minutos →
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECCIÓN 4 — Tabla comparativa ── */}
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
                  ["Artículos legales correctos", "Depende del abogado", "✅ Siempre, con IA"],
                  ["Formato aceptado por el MP", "No garantizado", "✅ Optimizado por estado"],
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

      {/* ── SECCIÓN 5 — Cómo funciona ── */}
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
                desc: "Te pedimos los datos del caso: qué pasó, cuándo, quién y dónde. No necesitas saber derecho.",
              },
              {
                icon: "🤖",
                title: "La IA redacta tu denuncia",
                desc: "Nuestro sistema genera la denuncia con los artículos del Código Penal de tu estado en menos de 1 minuto.",
              },
              {
                icon: "📥",
                title: "Descarga y presenta",
                desc: "Recibes el archivo Word y PDF listos para imprimir y presentar en el Ministerio Público.",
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

      {/* ── SECCIÓN 6 — Garantía ── */}
      <section className="bg-rojo-patrio text-white py-16 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="text-6xl mb-4">🛡️</div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Garantía de satisfacción</h2>
          <p className="text-white/90">
            Si tu denuncia no cumple con el formato requerido por el Ministerio Público de tu estado, te devolvemos el dinero. Sin preguntas.
          </p>
        </div>
      </section>

      {/* ── SECCIÓN 7 — Testimonios ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-10">
            Lo que dicen quienes ya la usaron
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: "Me atendieron rápido y el documento quedó perfecto. Fui al MP y lo aceptaron sin problema.",
                author: "— María G., Guadalajara",
              },
              {
                text: "Ahorramos mucho dinero. El abogado nos pedía $3,500 y aquí costó $249. La denuncia salió mejor.",
                author: "— Roberto M., CDMX",
              },
              {
                text: "Lo hice en el celular mientras esperaba en el MP. En 10 minutos tenía la denuncia lista.",
                author: "— Ana L., Monterrey",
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

      {/* ── SECCIÓN 8 — FAQ ── */}
      <section className="bg-gris-50 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 text-center mb-10">
            Preguntas frecuentes
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-white border border-gris-200 rounded-xl overflow-hidden"
              >
                <summary className="px-5 py-4 flex justify-between items-center cursor-pointer list-none hover:bg-gris-50 transition-colors">
                  <span className="font-semibold text-gris-900 pr-4">{faq.q}</span>
                  <span className="text-gris-400 text-xl flex-shrink-0 select-none group-open:hidden">+</span>
                  <span className="text-gris-400 text-xl flex-shrink-0 select-none hidden group-open:inline">−</span>
                </summary>
                <div className="border-t border-gris-200 px-5 py-4">
                  <p className="text-sm text-gris-600">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECCIÓN 9 — CTA final ── */}
      <section className="bg-azul-marino py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-white text-3xl font-bold mb-4">
            Tu denuncia lista en 10 minutos
          </h2>
          <p className="text-white/70 mb-8">$249 MXN · Pago único · Sin suscripción</p>
          <Link
            href="/escribir/denuncia-mp"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-azul-marino font-bold text-lg hover:bg-white/90 transition-colors min-h-[56px]"
          >
            Hacer mi denuncia ahora →
          </Link>
          <p className="text-white/50 text-sm mt-4">
            🔒 Pago seguro · Descarga inmediata · Garantía de devolución
          </p>
        </div>
      </section>

      {/* ── SECCIÓN 10 — Sticky footer mobile ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-azul-marino px-4 py-3 pb-4 flex items-center justify-between gap-4">
        <span className="text-white text-sm">Denuncia ante el MP — $249 MXN</span>
        <Link
          href="/escribir/denuncia-mp"
          className="bg-white text-azul-marino text-sm font-semibold px-4 py-2 rounded-xl flex-shrink-0"
        >
          Comenzar ahora →
        </Link>
      </div>
    </div>
  );
}
