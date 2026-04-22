import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { isAdmin } from "@/config/admin";

export async function GET() {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ usuario: null });
  }

  // Get latest user data including plan
  const { data: usuario } = await supabaseAdmin
    .from("usuarios")
    .select("id, email, nombre, plan")
    .eq("id", session.userId)
    .single();

  if (!usuario) {
    return NextResponse.json({ usuario: null });
  }

  // Determine display name for plan
  let planNombre = "Cobro por Evento";
  if (usuario.plan === "documentos") {
    planNombre = "Plan Mensual";
  } else if (usuario.plan === "abogado") {
    planNombre = "Plan Abogados";
  }

  return NextResponse.json({
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      plan: usuario.plan,
      planTipo: null,
      planNombre,
      esAdmin: isAdmin(usuario.email),
    },
  });
}
