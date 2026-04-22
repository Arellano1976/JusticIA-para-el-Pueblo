"use client";

import { useState } from "react";

type Pestana = "contacto" | "queja";

export default function ContactoPage() {
  const [pestana, setPestana] = useState<Pestana>("contacto");

  // Formulario 1 — Contacto general
  const [contacto, setContacto] = useState({
    nombre: "",
    correo: "",
    asunto: "",
    mensaje: "",
  });
  const [enviandoContacto, setEnviandoContacto] = useState(false);
  const [resultadoContacto, setResultadoContacto] = useState<{ tipo: "exito" | "error"; texto: string } | null>(null);

  // Formulario 2 — Queja formal
  const [queja, setQueja] = useState({
    nombre: "",
    correo: "",
    numeroDocumento: "",
    descripcion: "",
    solucionEsperada: "",
  });
  const [enviandoQueja, setEnviandoQueja] = useState(false);
  const [resultadoQueja, setResultadoQueja] = useState<{ tipo: "exito" | "error"; texto: string; folio?: string } | null>(null);

  async function handleContacto(e: React.FormEvent) {
    e.preventDefault();
    setEnviandoContacto(true);
    setResultadoContacto(null);
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contacto),
      });
      const data = await res.json();
      if (res.ok) {
        setResultadoContacto({ tipo: "exito", texto: "¡Mensaje enviado! Te responderemos a la brevedad." });
        setContacto({ nombre: "", correo: "", asunto: "", mensaje: "" });
      } else {
        setResultadoContacto({ tipo: "error", texto: data.error || "Error al enviar. Intenta de nuevo." });
      }
    } catch {
      setResultadoContacto({ tipo: "error", texto: "Error de conexión. Verifica tu internet e intenta de nuevo." });
    } finally {
      setEnviandoContacto(false);
    }
  }

  async function handleQueja(e: React.FormEvent) {
    e.preventDefault();
    setEnviandoQueja(true);
    setResultadoQueja(null);
    try {
      const res = await fetch("/api/queja", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(queja),
      });
      const data = await res.json();
      if (res.ok) {
        setResultadoQueja({
          tipo: "exito",
          texto: "Tu queja ha sido registrada exitosamente.",
          folio: data.folio,
        });
        setQueja({ nombre: "", correo: "", numeroDocumento: "", descripcion: "", solucionEsperada: "" });
      } else {
        setResultadoQueja({ tipo: "error", texto: data.error || "Error al enviar. Intenta de nuevo." });
      }
    } catch {
      setResultadoQueja({ tipo: "error", texto: "Error de conexión. Verifica tu internet e intenta de nuevo." });
    } finally {
      setEnviandoQueja(false);
    }
  }

  const inputClass =
    "w-full px-4 py-3 border border-gris-200 rounded-xl text-sm text-gris-900 placeholder-gris-400 focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino transition-colors bg-white";
  const labelClass = "block text-sm font-medium text-gris-700 mb-1.5";

  return (
    <main className="min-h-screen bg-gris-50">
      {/* Hero */}
      <section className="bg-azul-marino py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Contáctanos</h1>
          <p className="text-white/80 text-lg">
            ¿Tienes dudas, comentarios o algún problema con tu documento? Estamos aquí para ayudarte.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="max-w-2xl mx-auto px-4 -mt-1">
        <div className="flex rounded-t-2xl overflow-hidden border border-gris-200 border-b-0 mt-8">
          <button
            onClick={() => setPestana("contacto")}
            className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
              pestana === "contacto"
                ? "bg-white text-azul-marino border-b-2 border-azul-marino"
                : "bg-gris-100 text-gris-500 hover:text-gris-700"
            }`}
          >
            ✉️ Contacto general
          </button>
          <button
            onClick={() => setPestana("queja")}
            className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
              pestana === "queja"
                ? "bg-white text-rojo-patrio border-b-2 border-rojo-patrio"
                : "bg-gris-100 text-gris-500 hover:text-gris-700"
            }`}
          >
            ⚠️ Queja formal
          </button>
        </div>

        {/* Formulario 1 — Contacto general */}
        {pestana === "contacto" && (
          <div className="bg-white border border-gris-200 border-t-0 rounded-b-2xl rounded-tr-2xl p-6 md:p-8 mb-12">
            <p className="text-gris-500 text-sm mb-6">
              Escríbenos cualquier duda, comentario o sugerencia. Respondemos en un plazo de 24 a 48 horas hábiles.
            </p>

            {resultadoContacto && (
              <div
                className={`p-4 rounded-xl mb-6 text-sm font-medium ${
                  resultadoContacto.tipo === "exito"
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                {resultadoContacto.tipo === "exito" ? "✅ " : "❌ "}
                {resultadoContacto.texto}
              </div>
            )}

            <form onSubmit={handleContacto} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Nombre completo *</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Tu nombre"
                    value={contacto.nombre}
                    onChange={(e) => setContacto({ ...contacto, nombre: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Correo electrónico *</label>
                  <input
                    type="email"
                    className={inputClass}
                    placeholder="tu@correo.com"
                    value={contacto.correo}
                    onChange={(e) => setContacto({ ...contacto, correo: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Asunto *</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="¿En qué podemos ayudarte?"
                  value={contacto.asunto}
                  onChange={(e) => setContacto({ ...contacto, asunto: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Mensaje *</label>
                <textarea
                  className={`${inputClass} resize-none`}
                  rows={5}
                  placeholder="Describe tu consulta con el mayor detalle posible..."
                  value={contacto.mensaje}
                  onChange={(e) => setContacto({ ...contacto, mensaje: e.target.value })}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={enviandoContacto}
                className="w-full py-3.5 bg-azul-marino text-white font-semibold rounded-xl hover:bg-azul-marino/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {enviandoContacto ? "Enviando..." : "Enviar mensaje →"}
              </button>
            </form>
          </div>
        )}

        {/* Formulario 2 — Queja formal */}
        {pestana === "queja" && (
          <div className="bg-white border border-gris-200 border-t-0 rounded-b-2xl rounded-tr-2xl p-6 md:p-8 mb-12">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-amber-800">
                <strong>⚠️ Queja formal:</strong> Usa este formulario si tienes un problema serio con un documento generado,
                un cobro incorrecto u otra situación que requiere atención prioritaria.
                Recibirás un número de folio para dar seguimiento a tu caso.
              </p>
            </div>

            {resultadoQueja && (
              <div
                className={`p-5 rounded-xl mb-6 ${
                  resultadoQueja.tipo === "exito"
                    ? "bg-green-50 border border-green-200"
                    : "bg-red-50 border border-red-200"
                }`}
              >
                {resultadoQueja.tipo === "exito" ? (
                  <>
                    <p className="text-sm font-semibold text-green-800 mb-2">✅ {resultadoQueja.texto}</p>
                    {resultadoQueja.folio && (
                      <div className="bg-white border border-green-200 rounded-lg p-3 text-center">
                        <p className="text-xs text-gris-500">Tu número de folio es:</p>
                        <p className="text-2xl font-bold font-mono text-azul-marino mt-1">#{resultadoQueja.folio}</p>
                        <p className="text-xs text-gris-500 mt-1">Guárdalo para dar seguimiento</p>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-sm font-medium text-red-800">❌ {resultadoQueja.texto}</p>
                )}
              </div>
            )}

            <form onSubmit={handleQueja} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Nombre completo *</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Tu nombre"
                    value={queja.nombre}
                    onChange={(e) => setQueja({ ...queja, nombre: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Correo electrónico *</label>
                  <input
                    type="email"
                    className={inputClass}
                    placeholder="tu@correo.com"
                    value={queja.correo}
                    onChange={(e) => setQueja({ ...queja, correo: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Número de documento generado{" "}
                  <span className="text-gris-400 font-normal">(opcional)</span>
                </label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="ID del documento si aplica"
                  value={queja.numeroDocumento}
                  onChange={(e) => setQueja({ ...queja, numeroDocumento: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Descripción del problema *</label>
                <textarea
                  className={`${inputClass} resize-none`}
                  rows={4}
                  placeholder="Describe con detalle qué ocurrió, cuándo y cómo afectó tu experiencia..."
                  value={queja.descripcion}
                  onChange={(e) => setQueja({ ...queja, descripcion: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>¿Qué solución esperas? *</label>
                <textarea
                  className={`${inputClass} resize-none`}
                  rows={3}
                  placeholder="Indícanos qué resolución o acción esperas de nuestra parte..."
                  value={queja.solucionEsperada}
                  onChange={(e) => setQueja({ ...queja, solucionEsperada: e.target.value })}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={enviandoQueja}
                className="w-full py-3.5 bg-rojo-patrio text-white font-semibold rounded-xl hover:bg-rojo-patrio/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {enviandoQueja ? "Registrando queja..." : "Registrar queja formal →"}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
