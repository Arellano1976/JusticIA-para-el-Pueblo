"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export function OfertaPlan() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    async function checkPlan() {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) return;
        const data = await res.json();

        if (data.usuario && data.usuario.plan === "gratuito") {
          // Show offer after 1 second, only if not dismissed this session
          const dismissed = sessionStorage.getItem("oferta_plan_dismissed");
          if (!dismissed) {
            setTimeout(() => setVisible(true), 1000);
          }
        }
      } catch {
        // Not logged in
      }
    }
    checkPlan();
  }, []);

  function handleDismiss() {
    sessionStorage.setItem("oferta_plan_dismissed", "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 md:p-8 relative">
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 text-gris-400 hover:text-gris-700 transition-colors"
          aria-label="Cerrar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            Oferta para ti
          </div>
          <h2 className="text-xl font-bold text-gris-900 mb-2">
            Genera más documentos por menos
          </h2>
          <p className="text-sm text-gris-600">
            Con un plan mensual ahorras hasta un 70% por documento y accedes a funciones exclusivas.
          </p>
        </div>

        <div className="mb-6">
          <div className="border-2 border-dorado rounded-xl p-4 text-center relative">
            <p className="text-xs text-gris-500 mb-1">Plan Mensual</p>
            <p className="text-2xl font-bold text-azul-marino">$499</p>
            <p className="text-xs text-gris-500">MXN/mes</p>
            <p className="text-[10px] text-gris-400 mt-1">Documentos ilimitados</p>
          </div>
        </div>

        <div className="space-y-2">
          <Button
            variante="primario"
            tamano="lg"
            fullWidth
            onClick={() => {
              handleDismiss();
              router.push("/elegir-plan");
            }}
          >
            Ver planes y suscribirme
          </Button>
          <button
            onClick={handleDismiss}
            className="w-full text-sm text-gris-500 hover:text-gris-700 py-2 transition-colors"
          >
            No gracias, seguir con cobro por evento
          </button>
        </div>
      </div>
    </div>
  );
}
