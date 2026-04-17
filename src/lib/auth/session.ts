import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export interface SessionPayload {
  userId: string;
  email: string;
  nombre: string;
}

/**
 * Obtiene la sesión activa usando Supabase Auth.
 * Compatible con todas las rutas API que antes usaban el JWT personalizado.
 */
export async function getSession(): Promise<SessionPayload | null> {
  try {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) return null;

    // Obtener nombre del perfil en la base de datos
    const { data: perfil } = await supabaseAdmin
      .from("usuarios")
      .select("nombre")
      .eq("id", user.id)
      .single();

    return {
      userId: user.id,
      email: user.email ?? "",
      nombre: perfil?.nombre ?? user.user_metadata?.nombre ?? "",
    };
  } catch {
    return null;
  }
}

/**
 * Eliminar la sesión activa (sign out de Supabase).
 * @deprecated Usar supabase.auth.signOut() directamente en el cliente.
 */
export async function deleteSession() {
  const supabase = await createClient();
  await supabase.auth.signOut();
}

// Mantener compatibilidad — ya no se usan pero evita errores de importación
export async function createSession(_payload: SessionPayload): Promise<string> {
  return "";
}
export async function setSessionCookie(_token: string) {}
export async function getSessionFromRequest(_request: Request): Promise<SessionPayload | null> {
  return null;
}
