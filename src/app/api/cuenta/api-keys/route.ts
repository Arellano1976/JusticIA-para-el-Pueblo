import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { randomBytes } from "crypto";

const db = supabaseAdmin as any;

// ── GET: listar claves del usuario ───────────────────────────────────────────
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado." }, { status: 401 });

  const { data } = await db
    .from("api_keys")
    .select("id, nombre, key, activa, ultimo_uso, created_at")
    .eq("usuario_id", session.userId)
    .order("created_at", { ascending: false });

  // Enmascarar la clave: mostrar solo primeros 8 y últimos 4 caracteres
  const claves = (data || []).map((k: any) => ({
    ...k,
    key_preview: `${k.key.slice(0, 8)}...${k.key.slice(-4)}`,
    key: undefined, // nunca devolver la clave completa en listados
  }));

  return NextResponse.json({ claves });
}

// ── POST: crear nueva clave ───────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado." }, { status: 401 });

  const { nombre } = await request.json().catch(() => ({}));

  // Limitar a 5 claves por usuario
  const { count } = await db
    .from("api_keys")
    .select("*", { count: "exact", head: true })
    .eq("usuario_id", session.userId);

  if ((count || 0) >= 5) {
    return NextResponse.json({ error: "Máximo 5 claves API por cuenta." }, { status: 400 });
  }

  // Generar clave segura: jpk_live_<32 bytes aleatorios en hex>
  const keyValue = `jpk_live_${randomBytes(32).toString("hex")}`;

  const { data, error } = await db
    .from("api_keys")
    .insert({
      usuario_id: session.userId,
      key: keyValue,
      nombre: nombre || "Mi clave API",
    })
    .select("id, nombre, activa, created_at")
    .single();

  if (error) return NextResponse.json({ error: "Error al crear la clave." }, { status: 500 });

  // Devolver la clave completa SOLO en la creación (después ya no se puede ver completa)
  return NextResponse.json({ ...data, key: keyValue });
}
