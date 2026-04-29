import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { getPrecio } from "@/config/precios";

export async function POST(request: NextRequest) {
  try {
    const { tipoEscrito, estadoRepublica, municipio } = await request.json();

    if (!tipoEscrito || !estadoRepublica) {
      return NextResponse.json(
        { error: "Tipo de escrito y estado son requeridos." },
        { status: 400 }
      );
    }

    // Sesión opcional — el documento se puede crear anónimamente.
    const session = await getSession();
    const precio = getPrecio(tipoEscrito);

    // Guardar municipio pre-seleccionado en datos_formulario para recuperarlo
    // después del pago y redirigir al formulario con el municipio correcto.
    const datosIniciales: Record<string, string> = {};
    if (municipio) {
      datosIniciales._municipio = municipio;
    }

    const { data: doc, error: dbError } = await (supabaseAdmin as any) // eslint-disable-line @typescript-eslint/no-explicit-any
      .from("documentos")
      .insert({
        usuario_id: session?.userId || null,
        tipo_escrito: tipoEscrito,
        estado_republica: estadoRepublica,
        estado: "borrador",
        datos_formulario: datosIniciales,
        precio_cobrado: precio,
      })
      .select("id")
      .single();

    if (dbError || !doc) {
      console.error("Error creating document record:", dbError);
      return NextResponse.json(
        { error: "Error al crear el registro del documento." },
        { status: 500 }
      );
    }

    return NextResponse.json({ documentoId: doc.id });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Error in crear-documento:", msg);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
