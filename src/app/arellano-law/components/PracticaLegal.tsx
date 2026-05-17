"use client";

import { useState } from "react";

const casosGanados = [
  {
    id: "caso-1",
    titulo: "Amparo contra orden de aprehensión",
    ubicacion: "Jalisco",
    materia: "Penal",
    resultado: "Amparo concedido",
    descripcion:
      "Se obtuvo la suspensión definitiva y posteriormente el amparo y protección de la Justicia Federal, dejando sin efectos la orden de aprehensión dictada sin cumplir los requisitos del artículo 16 constitucional.",
    videoUrl: "",
  },
  {
    id: "caso-2",
    titulo: "Demanda de pensión alimenticia",
    ubicacion: "Guadalajara",
    materia: "Familiar",
    resultado: "Pensión decretada",
    descripcion:
      "Se logró el decreto de pensión alimenticia provisional desde la admisión de la demanda, asegurando el sustento de dos menores de edad mientras se resolvía el juicio en definitiva.",
    videoUrl: "",
  },
  {
    id: "caso-3",
    titulo: "Audiencia de vinculación a proceso",
    ubicacion: "CDMX",
    materia: "Penal",
    resultado: "No vinculación",
    descripcion:
      "Se demostró en audiencia que los datos de prueba eran insuficientes para acreditar el hecho delictuoso, logrando que el juez de control resolviera la no vinculación a proceso del imputado.",
    videoUrl: "",
  },
  {
    id: "caso-4",
    titulo: "Recurso de apelación penal",
    ubicacion: "Jalisco",
    materia: "Penal",
    resultado: "Sentencia revocada",
    descripcion:
      "Se interpuso recurso de apelación contra auto de vinculación a proceso, logrando que la Sala Penal revocara la resolución del juez de primera instancia por falta de fundamentación y motivación.",
    videoUrl: "",
  },
  {
    id: "caso-5",
    titulo: "Guarda y custodia",
    ubicacion: "Zapopan",
    materia: "Familiar",
    resultado: "Custodia otorgada",
    descripcion:
      "Se obtuvo la guarda y custodia definitiva a favor de la madre, con régimen de convivencias estructurado y pensión alimenticia a cargo del padre, priorizando el interés superior de los menores.",
    videoUrl: "",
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

        {/* CTA para subir videos */}
        <div className="al-practica-upload">
          <p className="al-practica-upload-title">🎬 ¿Tienes videos de audiencias ganadas?</p>
          <p className="al-practica-upload-desc">
            Sube tus videos para que los clientes vean tu experiencia real en tribunales.
          </p>
          <a
            href="https://wa.me/523311018309?text=Quiero%20subir%20videos%20de%20audiencias%20a%20mi%20página"
            target="_blank"
            rel="noopener noreferrer"
            className="al-practica-upload-btn"
          >
            Enviar videos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
