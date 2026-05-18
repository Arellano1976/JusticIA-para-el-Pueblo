"use client";

import { useState } from "react";

const casosGanados = [
  {
    id: "caso-1",
    titulo: "Amparo para obligar al Ministerio Público a judicializar",
    ubicacion: "Tonalá, Jalisco",
    materia: "Amparo",
    resultado: "Amparo concedido",
    descripcion:
      "Amparo para obligar al Ministerio Público que judicializara por el hecho que la ley señala como delito de Tortura por Funcionarios Públicos de Tonalá.",
    videoUrl: "https://www.youtube.com/embed/lWG57xpDDZc",
  },
  {
    id: "caso-2",
    titulo: "Auto de No Vinculación a Proceso — Peculado",
    ubicacion: "Jalisco",
    materia: "Penal",
    resultado: "Auto de NO Vinculación a Proceso",
    descripcion:
      "Auto de No Vinculación a Proceso por el hecho que la ley señala como delito de Peculado.",
    videoUrl: "https://www.youtube.com/embed/mZrS13LzRIs",
  },
  {
    id: "caso-3",
    titulo: "Sentencia Absolutoria — Homicidio Calificado",
    ubicacion: "Jalisco",
    materia: "Penal",
    resultado: "Sentencia Absolutoria",
    descripcion:
      "Sentencia Absolutoria por el hecho que la ley señala como delito de Homicidio Calificado, obteniendo la inmediata libertad del cliente.",
    videoUrl: "https://www.youtube.com/embed/pED8ucfd22A",
  },
  {
    id: "caso-4",
    titulo: "Amparo vs IMSS — Atención Médica INMEDIATA",
    ubicacion: "Jalisco",
    materia: "Amparo",
    resultado: "Atención Médica Inmediata",
    descripcion:
      "Amparo contra el IMSS para obligar a la institución a brindar atención médica inmediata al paciente.",
    videoUrl: "https://www.youtube.com/embed/rU6uhdUUnsU",
  },
  {
    id: "caso-5",
    titulo: "Sentencia condenatoria favorable — Reparación del daño",
    ubicacion: "Jalisco",
    materia: "Penal",
    resultado: "Sentencia Favorable",
    descripcion:
      "Sentencia condenatoria favorable al cliente en donde se obliga a realizarle el pago de la reparación del daño por más de $3,000,000.00 (tres millones de pesos).",
    videoUrl: "https://www.youtube.com/embed/okvZAxZJKgM",
  },
];

export function PracticaLegal() {
  const [casoActivo, setCasoActivo] = useState(0);
  const caso = casosGanados[casoActivo];

  function navegar(dir: "prev" | "next") {
    const total = casosGanados.length;
    setCasoActivo(dir === "next" ? (casoActivo + 1) % total : (casoActivo - 1 + total) % total);
  }

  return (
    <section className="al-practica-legal" id="practica-legal">
      <div className="al-container">
        {/* Encabezado */}
        <div className="al-practica-header">
          <span className="al-practica-eyebrow">Resultados reales, no promesas</span>
          <h2 className="al-practica-title">Experiencia en Juicio</h2>
          <p className="al-practica-subtitle">
            Nuestros resultados hablan por sí mismos. Casos reales donde obtuvimos
            resoluciones favorables en audiencias ante jueces y tribunales de México.
          </p>
        </div>

        {/* Carrusel principal */}
        <div className="al-practica-carousel">
          {/* Video / Placeholder */}
          <div className="al-practica-video">
            {caso.videoUrl ? (
              <iframe
                src={caso.videoUrl}
                title={caso.titulo}
                className="al-practica-iframe"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="al-practica-placeholder">
                <div className="al-practica-play">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--dorado-sello, #d4af37)">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <p className="al-practica-play-label">Video de audiencia — próximamente</p>
              </div>
            )}

            {/* Badges */}
            <div className="al-practica-badge al-practica-badge--resultado">
              ✓ {caso.resultado}
            </div>
            <div className="al-practica-badge al-practica-badge--materia">
              {caso.materia}
            </div>
          </div>

          {/* Info del caso */}
          <div className="al-practica-info">
            <h3 className="al-practica-caso-titulo">
              {caso.titulo} — <span>{caso.ubicacion}</span>
            </h3>
            <p className="al-practica-caso-desc">{caso.descripcion}</p>
          </div>

          {/* Controles */}
          <div className="al-practica-controls">
            <button onClick={() => navegar("prev")} className="al-practica-arrow" aria-label="Anterior">
              ‹
            </button>
            <div className="al-practica-dots">
              {casosGanados.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCasoActivo(i)}
                  className={`al-practica-dot ${i === casoActivo ? "al-practica-dot--active" : ""}`}
                  aria-label={`Caso ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={() => navegar("next")} className="al-practica-arrow" aria-label="Siguiente">
              ›
            </button>
          </div>
          <p className="al-practica-counter">
            Caso {casoActivo + 1} de {casosGanados.length}
          </p>
        </div>

        {/* Mini-grid de selección */}
        <div className="al-practica-grid">
          {casosGanados.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setCasoActivo(i)}
              className={`al-practica-thumb ${i === casoActivo ? "al-practica-thumb--active" : ""}`}
            >
              <span className="al-practica-thumb-materia">{c.materia}</span>
              <span className="al-practica-thumb-resultado">{c.resultado}</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
