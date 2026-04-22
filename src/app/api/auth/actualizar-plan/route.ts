import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json({ error: "Necesitas iniciar sesión." }, { status: 401 });
    }

    const { plan } = await request.json();

    if (!plan || plan !== "mensual") {
      return NextResponse.json({ error: "Plan no válido." }, { status: 400 });
    }

    const ahora = new Date();
    const finMes = new Date(ahora);
    finMes.setMonth(finMes.getMonth() + 1);

    // Update user plan in database with tracking fields
    const admin = supabaseAdmin as any;
    await admin
      .from("usuarios")
      .update({
        plan: "abogado",
        plan_tipo: plan,
        plan_inicio: ahora.toISOString(),
        plan_fin: finMes.toISOString(),
        documentos_mes_actual: 0,
        mes_conteo: ahora.toISOString().slice(0, 7),
      })
      .eq("id", session.userId);

    return NextResponse.json({ exito: true });
  } catch (error) {
    console.error("Error updating plan:", error);
    return NextResponse.json({ error: "Error al actualizar el plan." }, { status: 500 });
  }
}
