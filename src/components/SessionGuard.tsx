"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

/**
 * SessionGuard — protege computadoras públicas.
 *
 * Lógica:
 *  - Al hacer login, se guarda "session_active" en sessionStorage (se borra al cerrar el navegador)
 *    y, si el usuario marcó "Recordar mi sesión", también en localStorage.
 *  - Al cargar la app, si existe sesión pero NO hay ninguna marca → el navegador fue cerrado
 *    y reabierto sin "Recordar" → cerramos sesión correctamente via servidor (limpia cookies SSR).
 */
export default function SessionGuard() {
  const router = useRouter();

  useEffect(() => {
    async function verificarSesion() {
      const sessionActive = sessionStorage.getItem("session_active");
      const rememberSession = localStorage.getItem("remember_session");

      // Si hay marca activa → sesión válida, no hacer nada
      if (sessionActive || rememberSession) return;

      // Sin ninguna marca → verificar si hay sesión abierta
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // Los usuarios de OAuth (Google) sí se marcan en sessionStorage al pasar por el callback.
      // Si no hay marca Y el proveedor es Google → sesión huérfana de otra persona, cerrar.
      // Si el proveedor es email → definitivamente cerrar.
      // En ambos casos sin marca: cerrar sesión de forma segura vía servidor.
      await cerrarSesionServidor();
    }

    verificarSesion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function cerrarSesionServidor() {
    try {
      // Llama al endpoint SSR que limpia las cookies de autenticación correctamente
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Si falla el servidor, intentar también desde el cliente
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    // Limpiar cualquier marca residual
    localStorage.removeItem("remember_session");
    router.replace("/auth/login");
    router.refresh();
  }

  return null;
}
