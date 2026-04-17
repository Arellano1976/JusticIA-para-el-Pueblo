"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

/**
 * Página intermediaria después del login con Google (OAuth).
 * Su única función es marcar la sesión como activa en el navegador
 * (sessionStorage + localStorage "remember_session") y redirigir al destino final.
 *
 * Necesaria porque el callback de Supabase es server-side y no puede
 * acceder a sessionStorage/localStorage del navegador.
 */
export default function SessionReadyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Marcar sesión activa (como si hubiera iniciado sesión normalmente)
    sessionStorage.setItem("session_active", "1");
    // Los usuarios de Google/OAuth siempre recuerdan la sesión (es su propia cuenta)
    localStorage.setItem("remember_session", "1");

    // Redirigir al destino final
    const next = searchParams.get("next") || "/mis-documentos";
    router.replace(next);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-azul-marino border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm text-gris-500">Iniciando sesión...</p>
      </div>
    </div>
  );
}
