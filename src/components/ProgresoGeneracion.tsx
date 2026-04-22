"use client";

import { useState, useEffect } from "react";

interface ProgresoGeneracionProps {
  activo: boolean;
  duracionEstimadaMs?: number;
}

const MENSAJES_PROGRESO = [
  "Analizando los datos proporcionados...",
  "Identificando la autoridad competente...",
  "Construyendo los fundamentos legales...",
  "Redactando el proemio y los hechos...",
  "Aplicando la legislación estatal correspondiente...",
  "Desarrollando los argumentos jurídicos...",
  "Estructurando los conceptos de violación...",
  "Integrando jurisprudencia aplicable...",
  "Redactando los puntos petitorios...",
  "Revisando formato y estructura del escrito...",
  "Verificando requisitos procesales...",
  "Finalizando el documento...",
];

export function ProgresoGeneracion({
  activo,
  duracionEstimadaMs = 120000,
}: ProgresoGeneracionProps) {
  const [progreso, setProgreso] = useState(0);
  const [mensajeIndex, setMensajeIndex] = useState(0);

  useEffect(() => {
    if (!activo) {
      setProgreso(0);
      setMensajeIndex(0);
      return;
    }

    // Progress bar animation
    const intervaloProgreso = setInterval(() => {
      setProgreso((prev) => {
        if (prev >= 95) return 95; // Never reach 100 until actually done
        // Fast at start, slow at end
        const incremento = prev < 30 ? 1.5 : prev < 60 ? 0.8 : prev < 80 ? 0.4 : 0.15;
        return Math.min(prev + incremento, 95);
      });
    }, duracionEstimadaMs / 200);

    // Message rotation
    const intervaloMensaje = setInterval(() => {
      setMensajeIndex((prev) => (prev + 1) % MENSAJES_PROGRESO.length);
    }, duracionEstimadaMs / MENSAJES_PROGRESO.length);

    return () => {
      clearInterval(intervaloProgreso);
      clearInterval(intervaloMensaje);
    };
  }, [activo, duracionEstimadaMs]);

  if (!activo) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm">
      <div className="max-w-md w-full mx-4 text-center">
        {/* Animated scale icon */}
        <div className="mb-6">
          <div className="w-20 h-20 mx-auto relative">
            <svg
              viewBox="0 0 80 80"
              className="w-full h-full animate-pulse"
            >
              {/* Balance/scale icon */}
              <circle cx="40" cy="15" r="4" fill="#1a365d" />
              <line x1="40" y1="19" x2="40" y2="45" stroke="#1a365d" strokeWidth="3" />
              <line x1="15" y1="35" x2="65" y2="35" stroke="#1a365d" strokeWidth="3" />
              <line x1="15" y1="35" x2="20" y2="55" stroke="#1a365d" strokeWidth="2" />
              <line x1="65" y1="35" x2="60" y2="55" stroke="#1a365d" strokeWidth="2" />
              <path d="M 12 55 Q 20 65 28 55" fill="none" stroke="#16a34a" strokeWidth="2" />
              <path d="M 52 55 Q 60 65 68 55" fill="none" stroke="#16a34a" strokeWidth="2" />
              <line x1="30" y1="45" x2="50" y2="45" stroke="#1a365d" strokeWidth="4" />
            </svg>
          </div>
        </div>

        <h2 className="text-xl font-bold text-azul-marino mb-2">
          Generando tu documento
        </h2>
        <p className="text-sm text-gris-500 mb-6">
          Esto puede tomar hasta 2 minutos. No cierres esta ventana.
        </p>

        {/* Progress bar */}
        <div className="w-full bg-gris-200 rounded-full h-3 mb-4 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${progreso}%`,
              background: "linear-gradient(90deg, #1a365d 0%, #16a34a 100%)",
            }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-gris-500 mb-4">
          <span>{Math.round(progreso)}%</span>
          <span>{Math.ceil((100 - progreso) * 1.2)} seg restantes aprox.</span>
        </div>

        {/* Rotating message */}
        <div className="bg-azul-marino/5 rounded-xl px-4 py-3">
          <p className="text-sm text-azul-marino font-medium animate-fade-in">
            {MENSAJES_PROGRESO[mensajeIndex]}
          </p>
        </div>
      </div>
    </div>
  );
}
