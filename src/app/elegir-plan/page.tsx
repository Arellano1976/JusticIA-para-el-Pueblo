"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function ElegirPlanPage() {
  const [cargando, setCargando] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function handleUpgrade(plan: string) {
    setCargando(plan);
    setError("");

    try {
      const res = await fetch("/api/upgrade-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Error al procesar.");
        setCargando(null);
        return;
      }

      // Redirect to Stripe
      window.location.href = data.url;
    } catch {
      setError("Error de conexión.");
      setCargando(null);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          Oferta especial para ti
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-3">
          Ahorra con un plan mensual
        </h1>
        <p className="text-gris-600 max-w-xl mx-auto">
          Actualmente pagas por cada documento. Con un plan mensual, generas más documentos por menos dinero y accedes a funciones exclusivas.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-6 max-w-md mx-auto">
          <p className="text-sm text-red-800 text-center">{error}</p>
        </div>
      )}

      <div className="max-w-md mx-auto mb-10">
        {/* Plan Mensual */}
        <div className="bg-white border-2 border-dorado rounded-2xl p-8 relative shadow-lg">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="bg-dorado text-white text-xs font-bold px-4 py-1 rounded-full">
              Recomendado
            </span>
          </div>

          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 bg-dorado/10 text-dorado px-4 py-1.5 rounded-full text-sm font-semibold mb-3">
              Plan Mensual
            </div>
            <div className="text-4xl font-bold text-azul-marino mb-1">
              $499 <span className="text-lg font-normal text-gris-500">MXN/mes</span>
            </div>
            <p className="text-sm text-gris-500">Documentos ilimitados</p>
          </div>

          <ul className="space-y-2 mb-6 text-sm text-gris-700">
            {["Documentos ilimitados sin marca de agua", "Tu logo del despacho en cada documento", "Descarga en Word y PDF", "Soporte prioritario", "Todos los tipos de escrito"].map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-dorado font-bold mt-0.5">&#10003;</span>{b}
              </li>
            ))}
          </ul>

          <Button
            variante="primario"
            tamano="lg"
            fullWidth
            onClick={() => handleUpgrade("mensual")}
            cargando={cargando === "mensual"}
          >
            Suscribirme por $499/mes
          </Button>
        </div>
      </div>

      <div className="text-center">
        <Link href="/" className="text-sm text-gris-500 hover:text-azul-marino transition-colors">
          No gracias, continuar con cobro por evento &rarr;
        </Link>
      </div>
    </div>
  );
}
