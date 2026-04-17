import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";

const db = supabaseAdmin as any;

/**
 * GET /api/cuenta/tarjeta
 * Devuelve la tarjeta activa guardada del usuario (si existe).
 */
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado." }, { status: 401 });

  const { data } = await db
    .from("stripe_metodos_pago")
    .select("ultimo4, marca, created_at")
    .eq("usuario_id", session.userId)
    .eq("activo", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  return NextResponse.json({ tarjeta: data || null });
}
