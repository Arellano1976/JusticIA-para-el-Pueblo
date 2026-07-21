import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

// Nunca cachear: el cron debe consultar la base en cada ejecución.
export const dynamic = "force-dynamic";

/**
 * Ping diario para evitar que Supabase pause el proyecto por inactividad.
 * El plan gratuito de Supabase pausa el proyecto tras ~7 días sin actividad,
 * y estando pausado fallan todas las inserciones (error al crear documentos).
 *
 * Lo invoca el cron de Vercel definido en vercel.json.
 */
export async function GET(request: NextRequest) {
  // Si CRON_SECRET está definido en las variables de entorno, solo se aceptan
  // llamadas del cron de Vercel (que envía ese token). Si no está definido,
  // la ruta funciona igual — la consulta no expone ningún dato.
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const auth = request.headers.get("authorization");
    if (auth !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "No autorizado." }, { status: 401 });
    }
  }

  try {
    // Consulta trivial: head + count no descarga filas, solo despierta la base.
    const { error } = await supabaseAdmin
      .from("documentos")
      .select("id", { count: "exact", head: true });

    if (error) {
      console.error("keep-alive: falló la consulta a Supabase:", error);
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("keep-alive: error inesperado:", msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
