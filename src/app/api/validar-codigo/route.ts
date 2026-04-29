import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";

export async function POST(request: NextRequest) {
  try {
    // Sesión opcional — usuarios anónimos pueden validar códigos promocionales.
    const session = await getSession();

    const { codigo, documentoId } = await request.json();

    if (!codigo) {
      return NextResponse.json(
        { error: "Código requerido." },
        { status: 400 }
      );
    }

    // Buscar el código promocional
    const { data: codigoPromo } = await supabaseAdmin
      .from("codigos_promocion")
      .select("*")
      .eq("codigo", codigo.toUpperCase().trim())
      .single();

    if (!codigoPromo) {
      return NextResponse.json(
        { valido: false, error: "Código no encontrado." },
        { status: 200 }
      );
    }

    // Verificar si está activo
    if (!codigoPromo.activo) {
      return NextResponse.json(
        { valido: false, error: "Este código ya no está activo." },
        { status: 200 }
      );
    }

    // Verificar expiración
    if (codigoPromo.expires_at && new Date(codigoPromo.expires_at) < new Date()) {
      return NextResponse.json(
        { valido: false, error: "Este código ha expirado." },
        { status: 200 }
      );
    }

    // Verificar límite global de usos
    if (codigoPromo.max_usos !== null && codigoPromo.usos_actuales >= codigoPromo.max_usos) {
      return NextResponse.json(
        { valido: false, error: "Este código ha alcanzado su límite de usos." },
        { status: 200 }
      );
    }

    // Las siguientes verificaciones solo aplican si hay sesión activa
    if (session) {
      // Verificar si el usuario ya usó este código
      const { data: usoExistente } = await supabaseAdmin
        .from("usos_codigo")
        .select("id")
        .eq("codigo_id", codigoPromo.id)
        .eq("usuario_id", session.userId)
        .limit(1);

      if (usoExistente && usoExistente.length > 0) {
        return NextResponse.json(
          { valido: false, error: "Ya has usado este código." },
          { status: 200 }
        );
      }

      // Verificar regla de solo primer documento
      if (codigoPromo.solo_primer_documento) {
        const { data: documentosPagados } = await supabaseAdmin
          .from("documentos")
          .select("id")
          .eq("usuario_id", session.userId)
          .in("estado", ["pagado", "descargado"])
          .limit(1);

        if (documentosPagados && documentosPagados.length > 0) {
          return NextResponse.json(
            { valido: false, error: "Este código solo es válido para tu primer documento." },
            { status: 200 }
          );
        }
      }
    }
    // Si no hay sesión: omitir verificaciones de historial de usuario.
    // El límite global de usos (max_usos) sigue protegiendo contra abuso.

    return NextResponse.json({
      valido: true,
      descuento_porcentaje: codigoPromo.descuento_porcentaje,
      codigo_id: codigoPromo.id,
    });
  } catch (error) {
    console.error("Error validating promo code:", error);
    return NextResponse.json(
      { error: "Error al validar el código." },
      { status: 500 }
    );
  }
}
