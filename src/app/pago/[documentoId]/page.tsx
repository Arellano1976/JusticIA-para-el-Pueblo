"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function PagoPage() {
  const params = useParams();
  const documentoId = params.documentoId as string;
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function handlePagar() {
    setCargando(true);
    setError("");

    try {
      const res = await fetch("/api/stripe/crear-sesion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentoId }),
      });

      if (!res.ok) throw new Error("Error al crear sesión de pago");

      const { url } = await res.json();
      window.location.href = url;
    } catch {
      setError("Hubo un problema al procesar tu pago. Intenta de nuevo.");
      setCargando(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8 md:py-16">
      <Link
        href={`/vista-previa/${documentoId}`}
        className="inline-flex items-center text-sm text-gris-500 hover:text-azul-marino mb-6 transition-colors"
      >
        &larr; Volver a la vista previa
      </Link>

      <div className="bg-white border border-gris-200 rounded-2xl p-6 md:p-8">
        <h1 className="text-2xl font-bold text-gris-900 mb-6">
          Resumen de tu compra
        </h1>

        <div className="space-y-4 mb-8">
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

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <Button
          variante="primario"
          tamano="lg"
          fullWidth
          onClick={handlePagar}
          cargando={cargando}
        >
          Pagar con tarjeta
        </Button>

        <div className="flex items-center justify-center gap-2 mt-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gris-400"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span className="text-xs text-gris-400">
            Pago seguro procesado por Stripe
          </span>
        </div>
      </div>
    </div>
  );
}
