import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";

const db = supabaseAdmin as any;

// ── DELETE: eliminar clave ───────────────────────────────────────────────────
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado." }, { status: 401 });

  const { id } = await params;

  const { error } = await db
    .from("api_keys")
    .delete()
    .eq("id", id)
    .eq("usuario_id", session.userId); // solo puede borrar sus propias claves

  if (error) return NextResponse.json({ error: "Error al eliminar." }, { status: 500 });
  return NextResponse.json({ exito: true });
}

// ── PATCH: activar/desactivar clave ─────────────────────────────────────────
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado." }, { status: 401 });

  const { id } = await params;
  const { activa } = await request.json();

  const { error } = await db
    .from("api_keys")
    .update({ activa })
    .eq("id", id)
    .eq("usuario_id", session.userId);

  if (error) return NextResponse.json({ error: "Error al actualizar." }, { status: 500 });
  return NextResponse.json({ exito: true });
}
