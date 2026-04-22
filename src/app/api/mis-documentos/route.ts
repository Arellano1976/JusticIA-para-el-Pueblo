import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";

export async function GET() {
  const session = await getSession();

  if (!session) {
    return NextResponse.json(
      { error: "Necesitas iniciar sesión." },
      { status: 401 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("documentos")
    .select("id, tipo_escrito, estado, precio_cobrado, created_at")
    .eq("usuario_id", session.userId)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "Error al cargar documentos." },
      { status: 500 }
    );
  }

  return NextResponse.json({ documentos: data || [] });
}
