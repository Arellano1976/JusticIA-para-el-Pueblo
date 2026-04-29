import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { isAdmin } from "@/config/admin";

export async function POST(request: NextRequest) {
  try {
    const { documentoId, codigoPromo } = await request.json();

    if (!documentoId) {
      return NextResponse.json(
        { error: "ID de documento requerido." },
        { status: 400 }
      );
    }

    // Sesión opcional — el pago funciona sin cuenta (usuario anónimo)
    const session = await getSession();

    // Get the document to know the price.
    // Accepted: documents owned by the session user OR anonymous (usuario_id IS NULL).
    const query = supabaseAdmin
      .from("documentos")
      .select("id, tipo_escrito, precio_cobrado, estado, usuario_id")
      .eq("id", documentoId);

    // If the user is logged in, accept their own docs + anonymous ones;
    // if anonymous, accept only anonymous documents (no session to match against).
    const { data: documento } = session
      ? await query.or(`usuario_id.eq.${session.userId},usuario_id.is.null`).single()
      : await query.is("usuario_id", null).single();

    if (!documento) {
      return NextResponse.json(
        { error: "Documento no encontrado." },
        { status: 404 }
      );
    }

    // If the user is logged in and the document was anonymous, associate it now.
    if (session && !documento.usuario_id) {
      await supabaseAdmin
        .from("documentos")
        .update({ usuario_id: session.userId })
        .eq("id", documentoId);
    }

    // Admin users: skip Stripe, mark document as paid directly
    if (session && isAdmin(session.email)) {
      await supabaseAdmin
        .from("documentos")
        .update({ estado: "pagado", precio_cobrado: 0 })
        .eq("id", documentoId);

      const appUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || "https://www.justiciaparaelpueblo.com";
      return NextResponse.json({
        url: `${appUrl}/pago/exito?documento_id=${documentoId}&admin=true`,
      });
    }

    if (documento.estado === "pagado" || documento.estado === "descargado") {
      return NextResponse.json(
        { error: "Este documento ya fue pagado." },
        { status: 400 }
      );
    }

    const precioBase = documento.precio_cobrado || 24900;
    let precioFinal = precioBase;
    let codigoPromoData: { id: string; descuento_porcentaje: number } | null = null;

    if (codigoPromo) {
      const { data: codigo } = await supabaseAdmin
        .from("codigos_promocion")
        .select("*")
        .eq("codigo", codigoPromo.toUpperCase().trim())
        .single();

      if (!codigo || !codigo.activo) {
        return NextResponse.json(
          { error: "Código promocional no válido." },
          { status: 400 }
        );
      }

      if (codigo.expires_at && new Date(codigo.expires_at) < new Date()) {
        return NextResponse.json(
          { error: "El código promocional ha expirado." },
          { status: 400 }
        );
      }

      if (codigo.max_usos !== null && codigo.usos_actuales >= codigo.max_usos) {
        return NextResponse.json(
          { error: "El código ha alcanzado su límite de usos." },
          { status: 400 }
        );
      }

      // Verificar uso por usuario solo si hay sesión activa
      if (session) {
        const { data: usoExistente } = await supabaseAdmin
          .from("usos_codigo")
          .select("id")
          .eq("codigo_id", codigo.id)
          .eq("usuario_id", session.userId)
          .limit(1);

        if (usoExistente && usoExistente.length > 0) {
          return NextResponse.json(
            { error: "Ya has usado este código." },
            { status: 400 }
          );
        }

        if (codigo.solo_primer_documento) {
          const { data: documentosPagados } = await supabaseAdmin
            .from("documentos")
            .select("id")
            .eq("usuario_id", session.userId)
            .in("estado", ["pagado", "descargado"])
            .limit(1);

          if (documentosPagados && documentosPagados.length > 0) {
            return NextResponse.json(
              { error: "Este código solo es válido para tu primer documento." },
              { status: 400 }
            );
          }
        }
      }

      precioFinal = Math.round(precioBase * (1 - codigo.descuento_porcentaje / 100));
      codigoPromoData = { id: codigo.id, descuento_porcentaje: codigo.descuento_porcentaje };
    }

    const nombresEscritos: Record<string, string> = {
      demanda_alimentos: "Demanda de pensión alimenticia",
      denuncia_mp: "Denuncia ante Ministerio Público",
      divorcio_voluntario: "Divorcio voluntario",
      querella: "Querella penal",
      contestacion_demanda: "Contestación de demanda civil",
      amparo_indirecto_penal: "Amparo indirecto (penal)",
      amparo_indirecto_familiar: "Amparo indirecto (familiar)",
      amparo_indirecto_laboral: "Amparo indirecto (laboral)",
    };

    const appUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || "https://www.justiciaparaelpueblo.com";

    if (precioFinal <= 0) {
      await supabaseAdmin
        .from("documentos")
        .update({ estado: "pagado" })
        .eq("id", documentoId);

      await supabaseAdmin.from("pagos").insert({
        documento_id: documentoId,
        usuario_id: session?.userId || null,
        monto: 0,
        estado: "completado",
        stripe_session: `promo_${codigoPromoData?.id || "free"}`,
      });

      return NextResponse.json({
        url: `${appUrl}/pago/exito?documento_id=${documentoId}&session_id=promo_gratis`,
      });
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      // automatic_payment_methods activa Stripe Link y otros métodos disponibles
      // (incluyendo tarjeta). Stripe elige los mejores para el país/divisa del usuario.
      automatic_payment_methods: { enabled: true },
      currency: "mxn",
      line_items: [
        {
          price_data: {
            currency: "mxn",
            product_data: {
              name: nombresEscritos[documento.tipo_escrito] || "Documento legal",
              description: codigoPromoData
                ? `Documento legal completo (${codigoPromoData.descuento_porcentaje}% de descuento aplicado)`
                : "Documento legal completo en formato Word y PDF, sin marca de agua.",
            },
            unit_amount: precioFinal,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${appUrl}/pago/exito?documento_id=${documentoId}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/pago/${documentoId}`,
      metadata: {
        documento_id: documentoId,
        usuario_id: session?.userId || "",
        ...(codigoPromoData ? { codigo_promo_id: codigoPromoData.id } : {}),
      },
      ...(session?.email ? { customer_email: session.email } : {}),
    });

    await supabaseAdmin.from("pagos").insert({
      documento_id: documentoId,
      usuario_id: session?.userId || null,
      monto: precioFinal,
      estado: "pendiente",
      stripe_session: checkoutSession.id,
    });

    if (codigoPromoData) {
      const { data: codigoDB } = await supabaseAdmin
        .from("codigos_promocion")
        .select("usos_actuales")
        .eq("id", codigoPromoData.id)
        .single();

      await supabaseAdmin.from("usos_codigo").insert({
        codigo_id: codigoPromoData.id,
        usuario_id: session?.userId || null,
        documento_id: documentoId,
        descuento_aplicado: codigoPromoData.descuento_porcentaje,
      });

      await supabaseAdmin
        .from("codigos_promocion")
        .update({ usos_actuales: (codigoDB?.usos_actuales ?? 0) + 1 })
        .eq("id", codigoPromoData.id);
    }

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Error creating checkout session:", msg, error);
    return NextResponse.json(
      { error: "Error al crear la sesión de pago.", detalle: msg },
      { status: 500 }
    );
  }
}
