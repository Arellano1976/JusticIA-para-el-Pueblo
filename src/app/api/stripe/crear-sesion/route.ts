import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const { documentoId } = await request.json();

    if (!documentoId) {
      return NextResponse.json(
        { error: "ID de documento requerido." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Necesitas iniciar sesión." },
        { status: 401 }
      );
    }

    // Get the document to know the price
    const { data: documento } = await supabase
      .from("documentos")
      .select("id, tipo_escrito, precio_cobrado, estado")
      .eq("id", documentoId)
      .eq("usuario_id", user.id)
      .single();

    if (!documento) {
      return NextResponse.json(
        { error: "Documento no encontrado." },
        { status: 404 }
      );
    }

    if (documento.estado === "pagado" || documento.estado === "descargado") {
      return NextResponse.json(
        { error: "Este documento ya fue pagado." },
        { status: 400 }
      );
    }

    const nombresEscritos: Record<string, string> = {
      demanda_alimentos: "Demanda de pensión alimenticia",
      denuncia_mp: "Denuncia ante Ministerio Público",
      divorcio_voluntario: "Divorcio voluntario",
    };

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      currency: "mxn",
      line_items: [
        {
          price_data: {
            currency: "mxn",
            product_data: {
              name:
                nombresEscritos[documento.tipo_escrito] ||
                "Documento legal",
              description:
                "Documento legal completo en formato Word y PDF, sin marca de agua.",
            },
            unit_amount: documento.precio_cobrado || 24900,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${appUrl}/pago/exito?documento_id=${documentoId}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/pago/${documentoId}`,
      metadata: {
        documento_id: documentoId,
        usuario_id: user.id,
      },
      customer_email: user.email,
    });

    // Save payment record
    await supabase.from("pagos").insert({
      documento_id: documentoId,
      usuario_id: user.id,
      monto: documento.precio_cobrado || 24900,
      estado: "pendiente",
      stripe_session: session.id,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      { error: "Error al crear la sesión de pago." },
      { status: 500 }
    );
  }
}
