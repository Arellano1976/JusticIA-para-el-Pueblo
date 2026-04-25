"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const PRECIO_BASE = 249; // $249 MXN

export default function PagoPage() {
  const params = useParams();
  const router = useRouter();
  const documentoId = params.documentoId as string;
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  // Auth state
  const [verificandoAuth, setVerificandoAuth] = useState(true);
  const [usuarioLogueado, setUsuarioLogueado] = useState(false);

  // Promo code state
  const [codigoPromo, setCodigoPromo] = useState("");
  const [validandoCodigo, setValidandoCodigo] = useState(false);
  const [codigoValido, setCodigoValido] = useState(false);
  const [codigoError, setCodigoError] = useState("");
  const [descuentoPorcentaje, setDescuentoPorcentaje] = useState(0);

  const precioFinal = codigoValido
    ? Math.round(PRECIO_BASE * (1 - descuentoPorcentaje / 100))
    : PRECIO_BASE;

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const { usuario } = await res.json();
          if (usuario) {
            setUsuarioLogueado(true);
            // Admin users don't need to pay — redirect back to preview
            if (usuario.esAdmin) {
              router.replace(`/vista-previa/${documentoId}`);
              return;
            }
          }
        }
      } catch {
        // Ignore
      } finally {
        setVerificandoAuth(false);
      }
    }
    checkAuth();
  }, [documentoId, router]);

  async function handleValidarCodigo() {
    if (!codigoPromo.trim()) return;
    setValidandoCodigo(true);
    setCodigoError("");
    setCodigoValido(false);
    try {
      const res = await fetch("/api/validar-codigo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigo: codigoPromo, documentoId }),
      });
      const data = await res.json();
      if (!res.ok) { setCodigoError(data.error || "Error al validar el código."); return; }
      if (data.valido) {
        setCodigoValido(true);
        setDescuentoPorcentaje(data.descuento_porcentaje);
      } else {
        setCodigoError(data.error || "Código no válido.");
      }
    } catch {
      setCodigoError("Error al validar el código.");
    } finally {
      setValidandoCodigo(false);
    }
  }

  function handleQuitarCodigo() {
    setCodigoPromo(""); setCodigoValido(false); setCodigoError(""); setDescuentoPorcentaje(0);
  }

  async function handlePagar() {
    setCargando(true); setError("");
    try {
      const res = await fetch("/api/stripe/crear-sesion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentoId, codigoPromo: codigoValido ? codigoPromo : undefined }),
      });
      if (!res.ok) throw new Error("Error al crear sesión de pago");
      const { url } = await res.json();
      window.location.href = url;
    } catch {
      setError("Hubo un problema al procesar tu pago. Intenta de nuevo.");
      setCargando(false);
    }
  }

  // Mientras se verifica si está logueado, mostrar loading
  if (verificandoAuth) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gris-200 rounded w-48 mx-auto mb-4" />
          <div className="h-64 bg-gris-100 rounded-xl" />
        </div>
      </div>
    );
  }

  // Gate de registro: el usuario no está logueado
  if (!usuarioLogueado) {
    return (
      <div className="max-w-lg mx-auto px-4 py-8 md:py-16">
        <Link
          href={`/vista-previa/${documentoId}`}
          className="inline-flex items-center text-sm text-gris-500 hover:text-azul-marino mb-6 transition-colors"
        >
          &larr; Volver a la vista previa
        </Link>

        <div className="bg-white border border-gris-200 rounded-2xl p-6 md:p-8 text-center">
          <div className="w-16 h-16 bg-azul-marino/10 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="text-azul-marino">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-gris-900 mb-3">
            Crea tu cuenta para continuar
          </h1>
          <p className="text-gris-600 mb-2">
            Para descargar tu documento necesitas una cuenta.
          </p>
          <p className="text-sm text-gris-500 mb-8">
            Es gratis y solo toma un minuto. Tu documento ya está guardado —
            no tendrás que volver a llenarlo.
          </p>

          <div className="space-y-3">
            <Link
              href={`/auth/registro?redirect=/pago/${documentoId}`}
              className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl bg-azul-marino text-white font-semibold hover:bg-azul-marino/90 transition-colors min-h-[52px]"
            >
              Crear cuenta gratis →
            </Link>
            <Link
              href={`/auth/login?redirect=/pago/${documentoId}`}
              className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl border border-gris-300 text-gris-700 font-medium hover:bg-gris-50 transition-colors min-h-[52px]"
            >
              Ya tengo cuenta — Iniciar sesión
            </Link>
          </div>

          <p className="text-xs text-gris-400 mt-6">
            🔒 Tu información está protegida. No enviamos spam.
          </p>
        </div>
      </div>
    );
  }

  // Usuario autenticado: mostrar resumen de pago normal
  return (
    <div className="max-w-lg mx-auto px-4 py-8 md:py-16">
      <Link
        href={`/vista-previa/${documentoId}`}
        className="inline-flex items-center text-sm text-gris-500 hover:text-azul-marino mb-6 transition-colors"
      >
        &larr; Volver a la vista previa
      </Link>

      <div className="bg-white border border-gris-200 rounded-2xl p-6 md:p-8">
        <h1 className="text-2xl font-bold text-gris-900 mb-6">Resumen de tu compra</h1>

        <div className="space-y-4 mb-6">
          <h2 className="text-lg font-semibold text-gris-800">Recibirás:</h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-gris-700">
              <span className="text-green-600 font-bold">&#10003;</span>
              Documento Word (.docx) editable sin marca de agua
            </li>
            <li className="flex items-center gap-3 text-sm text-gris-700">
              <span className="text-green-600 font-bold">&#10003;</span>
              Documento PDF listo para imprimir sin marca de agua
            </li>
            <li className="flex items-center gap-3 text-sm text-gris-700">
              <span className="text-green-600 font-bold">&#10003;</span>
              Descarga inmediata tras el pago
            </li>
          </ul>
        </div>

        {/* Promo code section */}
        <div className="border border-gris-200 rounded-xl p-4 mb-6">
          <label className="block text-sm font-medium text-gris-700 mb-2">Codigo promocional</label>
          {codigoValido ? (
            <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-4 py-2">
              <div>
                <span className="text-sm font-semibold text-green-800">{codigoPromo.toUpperCase()}</span>
                <span className="text-sm text-green-700 ml-2">-{descuentoPorcentaje}% aplicado</span>
              </div>
              <button onClick={handleQuitarCodigo} className="text-sm text-red-600 hover:text-red-800 font-medium">Quitar</button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={codigoPromo}
                onChange={(e) => { setCodigoPromo(e.target.value); setCodigoError(""); }}
                placeholder="Ej: JUSTICIA50"
                className="flex-1 px-4 py-2 border border-gris-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino"
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleValidarCodigo(); } }}
              />
              <Button variante="outline" tamano="sm" onClick={handleValidarCodigo} cargando={validandoCodigo} disabled={!codigoPromo.trim()}>Aplicar</Button>
            </div>
          )}
          {codigoError && <p className="text-xs text-red-600 mt-2">{codigoError}</p>}
        </div>

        {/* Price summary */}
        <div className="border-t border-gris-200 pt-4 mb-6 space-y-2">
          <div className="flex justify-between text-sm text-gris-600">
            <span>Documento legal</span><span>${PRECIO_BASE} MXN</span>
          </div>
          {codigoValido && (
            <div className="flex justify-between text-sm text-green-700">
              <span>Descuento ({descuentoPorcentaje}%)</span><span>-${PRECIO_BASE - precioFinal} MXN</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold text-gris-900 pt-2 border-t border-gris-100">
            <span>Total</span><span>${precioFinal} MXN</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <Button variante="primario" tamano="lg" fullWidth onClick={handlePagar} cargando={cargando}>
          {precioFinal === 0 ? "Obtener gratis" : `Pagar $${precioFinal} MXN`}
        </Button>

        <div className="flex items-center justify-center gap-2 mt-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            className="text-gris-400">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span className="text-xs text-gris-400">Pago seguro procesado por Stripe</span>
        </div>
      </div>
    </div>
  );
}
