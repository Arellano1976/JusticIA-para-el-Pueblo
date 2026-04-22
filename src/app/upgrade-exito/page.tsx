"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

function UpgradeExitoContent() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "";
  const [actualizado, setActualizado] = useState(false);

  useEffect(() => {
    async function actualizarPlan() {
      try {
        await fetch("/api/auth/actualizar-plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan }),
        });
        setActualizado(true);
      } catch {
        // ignore
      }
    }
    if (plan) actualizarPlan();
  }, [plan]);

  const nombres: Record<string, string> = {
    mensual: "Plan Mensual",
    diamante: "Plan Mensual",
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-2">
        ¡Bienvenido al {nombres[plan] || "nuevo plan"}!
      </h1>
      <p className="text-gris-600 mb-8">
        Tu suscripción está activa. Ahora puedes generar documentos con todas las ventajas de tu plan.
      </p>

      <Link href="/">
        <Button variante="primario" tamano="lg">
          Comenzar a generar documentos
        </Button>
      </Link>
    </div>
  );
}

export default function UpgradeExitoPage() {
  return (
    <Suspense fallback={<div className="text-center py-16">Cargando...</div>}>
      <UpgradeExitoContent />
    </Suspense>
  );
}
