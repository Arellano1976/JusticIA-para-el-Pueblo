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
 *  - Al cargar la app, si existe sesión en Supabase pero NO hay marca en sessionStorage
 *    ni en localStorage → el navegador fue cerrado y reabierto sin "Recordar" → cerramos sesión.
 */
export default function SessionGuard() {
  const router = useRouter();

  useEffect(() => {
    async function verificarSesion() {
      const sessionActive = sessionStorage.getItem("session_active");
      const rememberSession = localStorage.getItem("remember_session");

      // Si hay marca en sessionStorage o en localStorage → sesión válida, no hacer nada
      if (sessionActive || rememberSession) return;

      // Sin ninguna marca → verificar si hay sesión abierta
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // Los usuarios de OAuth (Google) no aplican esta restricción —
      // su autenticación ya requirió interacción activa con Google.
      const proveedor = session.user.app_metadata?.provider;
      if (proveedor && proveedor !== "email") return;

      // Email/contraseña sin "Recordar mi sesión" → el navegador se cerró → cerrar sesión
      await supabase.auth.signOut();
      router.replace("/auth/login");
      router.refresh();
    }

    verificarSesion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
