import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getPrecio } from "@/config/precios";

export async function POST(request: NextRequest) {
  try {
    const { tipoEscrito, estadoRepublica } = await request.json();

    if (!tipoEscrito || !estadoRepublica) {
      return NextResponse.json(
        { error: "Tipo de escrito y estado son requeridos." },
        { status: 400 }
      );
    }

    const precio = getPrecio(tipoEscrito);

    const { data: doc, error: dbError } = await (supabaseAdmin as any)
      .from("documentos")
      .insert({
        tipo_escrito: tipoEscrito,
        estado_republica: estadoRepublica,
        estado: "pendiente_pago",
        datos_formulario: {},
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
  } catch (error: any) {
    console.error("Error in crear-documento:", error?.message);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
