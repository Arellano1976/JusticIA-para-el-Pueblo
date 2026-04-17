import { supabaseAdmin } from "@/lib/supabase/admin";

export interface ApiKeyValidation {
  userId: string;
  email: string;
  keyId: string;
}

/**
 * Valida una API key y actualiza su último uso.
 * Devuelve null si la clave no existe o está inactiva.
 */
export async function validateApiKey(key: string): Promise<ApiKeyValidation | null> {
  const { data } = await (supabaseAdmin as any)
    .from("api_keys")
    .select("id, usuario_id, activa, usuarios(email)")
    .eq("key", key)
    .single();

  if (!data || !data.activa) return null;

  // Actualizar último uso en background
  (supabaseAdmin as any)
    .from("api_keys")
    .update({ ultimo_uso: new Date().toISOString() })
    .eq("id", data.id);

  return {
    userId: data.usuario_id,
    email: data.usuarios?.email ?? "",
    keyId: data.id,
  };
}
