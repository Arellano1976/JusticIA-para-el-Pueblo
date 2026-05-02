import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { isAdmin } from "@/config/admin";

const ADMIN_EMAIL = "arturo_arellano@hotmail.com";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.email !== ADMIN_EMAIL) {
      return NextResponse.json({ error: "No autorizado." }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { activo } = body;

    if (typeof activo !== "boolean") {
      return NextResponse.json(
        { error: "El campo 'activo' es requerido y debe ser booleano." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("codigos_promocion")
      .update({ activo })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    if (!data) {
      return NextResponse.json(
        { error: "Código no encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({ codigo: data });
  } catch (error) {
    console.error("Error toggling promo code:", error);
    return NextResponse.json(
      { error: "Error al actualizar el código." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || !isAdmin(session.email)) {
      return NextResponse.json({ error: "No autorizado." }, { status: 403 });
    }

    const { id } = await params;

    const { error } = await supabaseAdmin
      .from("codigos_promocion")
      .delete()
      .eq("id", id);

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error eliminando código:", error);
    return NextResponse.json(
      { error: "Error al eliminar el código." },
      { status: 500 }
    );
  }
}
