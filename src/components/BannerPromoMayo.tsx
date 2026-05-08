"use client";

import { useState, useEffect } from "react";

// ── Configuración de la campaña ──────────────────────────────────────────────
const PROMO_INICIO = new Date("2026-05-05T00:00:00-06:00").getTime();
const PROMO_FIN    = new Date("2026-05-16T00:00:00-06:00").getTime(); // después del 15 mayo medianoche
const CUPONES_MAX  = 50;
const CUPONES_MIN  = 10; // mínimo al que llega antes de agotarse

// ── Lógica del contador ──────────────────────────────────────────────────────

/**
 * Calcula los cupones restantes según el tiempo transcurrido.
 * Curva logarítmica: baja rápido al inicio, se estabiliza cerca del fin.
 * Mismo resultado para todos los usuarios al mismo tiempo (determinista).
 */
function calcularCuponesBase(): number {
  const ahora = Date.now();
  if (ahora >= PROMO_FIN) return 0;
  if (ahora <= PROMO_INICIO) return CUPONES_MAX;

  const progreso = (ahora - PROMO_INICIO) / (PROMO_FIN - PROMO_INICIO); // 0→1
  // log(1 + t*9)/log(10): en t=0 → 0, en t=1 → 1
  const curva = Math.log(1 + progreso * 9) / Math.log(10);
  const base = Math.round(CUPONES_MAX - curva * (CUPONES_MAX - CUPONES_MIN));

  // Variación pseudo-aleatoria por franja de 2h (igual para todos en la misma franja)
  const slot = Math.floor(ahora / (2 * 60 * 60 * 1000));
  const variacion = [0, -1, -2, 0, -1, 0][slot % 6];

  return Math.max(0, Math.min(CUPONES_MAX, base + variacion));
}

/**
 * Devuelve los cupones actuales y los persiste en localStorage.
 * Garantía: nunca sube — siempre toma el mínimo entre lo calculado y lo guardado.
 */
export function getCuponesActivos(): number {
  const calculated = calcularCuponesBase();
  if (typeof window === "undefined") return calculated;

  const stored = localStorage.getItem("promo_mayo10_cupones");
  const storedNum = stored !== null ? parseInt(stored, 10) : null;

  const final =
    storedNum !== null && !isNaN(storedNum)
      ? Math.min(storedNum, calculated)
      : calculated;

  localStorage.setItem("promo_mayo10_cupones", String(final));
  return final;
}

// ── Hook ─────────────────────────────────────────────────────────────────────

export function usePromoMayo() {
  const [cupones, setCupones] = useState<number | null>(null);

  useEffect(() => {
    setCupones(getCuponesActivos());
    // Actualizar cada 10 minutos por si el usuario deja la pestaña abierta
    const interval = setInterval(() => {
      setCupones(getCuponesActivos());
    }, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const vencida    = Date.now() >= PROMO_FIN;
  const agotado    = cupones !== null && (cupones === 0 || vencida);
  const promoActiva = cupones !== null && cupones > 0 && !vencida;
  const pocosQuedantes = promoActiva && cupones! <= 5;

  return { cupones, promoActiva, pocosQuedantes, agotado };
}

// ── Componente ────────────────────────────────────────────────────────────────

const ALTO_BANNER = 52; // px — debe coincidir con el padding del spacer

export function BannerPromoMayo() {
  const { cupones, promoActiva, pocosQuedantes, agotado } = usePromoMayo();

  // Antes de hidratación no renderizamos nada (evita layout shift)
  if (cupones === null) {
    return <div style={{ height: ALTO_BANNER }} aria-hidden="true" />;
  }

  // ── Tokens según estado ──
  let gradient: string;
  let chipColor: string;

  if (agotado) {
    gradient = "#6B7280";
    chipColor = "#6B7280";
  } else if (pocosQuedantes) {
    gradient = "linear-gradient(135deg, #B45309 0%, #92400E 100%)";
    chipColor = "#92400E";
  } else {
    gradient = "linear-gradient(135deg, #047857 0%, #065F46 100%)";
    chipColor = "#065F46";
  }

  return (
    <>
      {/* Spacer en flujo normal para que el header no quede tapado */}
      <div style={{ height: ALTO_BANNER }} aria-hidden="true" />

      {/* Banner fijo en la parte superior */}
      <div
        role="banner"
        aria-label="Promoción especial de descuento"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          background: gradient,
          padding: "9px 16px 10px",
        }}
      >
        {agotado ? (
          // ── Estado agotado / vencido ──
          <p
            style={{
              margin: 0,
              color: "#fff",
              fontWeight: 700,
              fontSize: 12,
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            Cupones agotados — gracias a todos los que aprovecharon
          </p>
        ) : (
          // ── Estado activo (verde) o urgente (ámbar) ──
          <>
            <p
              style={{
                margin: "0 0 3px",
                color: "#fff",
                fontWeight: 700,
                fontSize: 12,
                lineHeight: 1.4,
              }}
            >
              {pocosQuedantes ? "¡Últimos " : "Paga hoy y ahorra 10% — quedan "}
              <span
                style={{
                  background: "rgba(255,255,255,0.25)",
                  padding: "1px 7px",
                  borderRadius: 99,
                  fontWeight: 700,
                }}
              >
                {cupones}
              </span>
              {pocosQuedantes ? " cupones! Ahorra 10% hoy" : " cupones"}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                flexWrap: "wrap",
              }}
            >
              <span style={{ color: "rgba(255,255,255,0.88)", fontSize: 11 }}>
                Usa el código
              </span>
              <span
                style={{
                  background: "#fff",
                  color: chipColor,
                  fontWeight: 700,
                  fontSize: 11,
                  padding: "1px 9px",
                  borderRadius: 99,
                  letterSpacing: "0.05em",
                }}
              >
                MAYO10
              </span>
              <span style={{ color: "rgba(255,255,255,0.88)", fontSize: 11 }}>
                · Termina el 15 de mayo
              </span>
            </div>
          </>
        )}
      </div>
    </>
  );
}
