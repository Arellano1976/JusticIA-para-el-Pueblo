import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";

const ADMIN_EMAIL = "arturo_arellano@hotmail.com";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.email !== ADMIN_EMAIL) {
      return NextResponse.json({ error: "No autorizado." }, { status: 403 });
    }

    const { data, error } = await supabaseAdmin
      .from("codigos_promocion")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ codigos: data });
  } catch (error) {
    console.error("Error listing promo codes:", error);
    return NextResponse.json(
      { error: "Error al obtener los códigos." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.email !== ADMIN_EMAIL) {
      return NextResponse.json({ error: "No autorizado." }, { status: 403 });
    }

    const body = await request.json();
    const {
      codigo,
      descuento_porcentaje,
      max_usos,
      solo_primer_documento,
      expires_at,
    } = body;

    if (!codigo || !descuento_porcentaje) {
      return NextResponse.json(
        { error: "Código y porcentaje de descuento son requeridos." },
        { status: 400 }
      );
    }

    if (descuento_porcentaje < 1 || descuento_porcentaje > 100) {
      return NextResponse.json(
        { error: "El porcentaje debe estar entre 1 y 100." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("codigos_promocion")
      .insert({
        codigo: codigo.toUpperCase().trim(),
        descuento_porcentaje,
        max_usos: max_usos || null,
        solo_primer_documento: solo_primer_documento ?? true,
        expires_at: expires_at || null,
      })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Ya existe un código con ese nombre." },
          { status: 409 }
        );
      }
      throw error;
    }

    return NextResponse.json({ codigo: data }, { status: 201 });
  } catch (error) {
    console.error("Error creating promo code:", error);
    return NextResponse.json(
      { error: "Error al crear el código." },
      { status: 500 }
    );
  }
}
