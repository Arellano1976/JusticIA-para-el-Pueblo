import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { supabaseAdmin } from "@/lib/supabase/admin";

/**
 * POST /api/stripe/verificar-pago
 *
 * Verifica el pago con Stripe y marca el documento como "pagado".
 * Funciona para usuarios autenticados y anónimos.
 * El UUID del documento (128 bits) es seguridad suficiente.
 *
 * session_id especiales (no requieren Stripe):
 *   "promo_*"      — código de descuento 100% ya procesado en crear-sesion
 *   "ya_generado"  — documento generado después del pago (flujo paga-primero)
 */
export async function POST(request: NextRequest) {
  try {
    const { documentoId, sessionId } = await request.json();

    if (!documentoId || !sessionId) {
      return NextResponse.json(
        { error: "Datos incompletos." },
        { status: 400 }
      );
    }

    // Casos especiales que no requieren verificación con Stripe
    if (
      sessionId === "promo_gratis" ||
      sessionId.startsWith("promo_") ||
      sessionId === "ya_generado"
    ) {
      return NextResponse.json({ exito: true, estado: "pagado" });
    }

    // Verificar pago directamente con Stripe
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId);

    if (checkoutSession.payment_status !== "paid") {
      return NextResponse.json(
        { error: "El pago aún no ha sido confirmado por Stripe." },
        { status: 402 }
      );
    }

    // Actualizar estado — filtramos solo por ID para soportar usuarios anónimos.
    const admin = supabaseAdmin as any; // eslint-disable-line @typescript-eslint/no-explicit-any
    await admin
      .from("documentos")
      .update({
        estado: "pagado",
        stripe_payment: checkoutSession.payment_intent as string,
      })
      .eq("id", documentoId);

    // Actualizar registro de pago
    await admin
      .from("pagos")
      .update({
        estado: "completado",
        stripe_payment: checkoutSession.payment_intent as string,
      })
      .eq("stripe_session", sessionId);

    return NextResponse.json({ exito: true, estado: "pagado" });
  } catch (error) {
    console.error("Error verifying payment:", error);
    return NextResponse.json(
      { error: "Error al verificar el pago." },
      { status: 500 }
    );
  }
}
