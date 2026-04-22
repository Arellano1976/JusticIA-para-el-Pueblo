import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "Necesitas iniciar sesión." },
        { status: 401 }
      );
    }

    const { documentoId, sessionId } = await request.json();

    if (!documentoId || !sessionId) {
      return NextResponse.json(
        { error: "Datos incompletos." },
        { status: 400 }
      );
    }

    // Verify payment directly with Stripe
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId);

    if (checkoutSession.payment_status !== "paid") {
      return NextResponse.json(
        { error: "El pago aún no ha sido confirmado por Stripe." },
        { status: 402 }
      );
    }

    // Update document status to paid
    const admin = supabaseAdmin as any; // eslint-disable-line @typescript-eslint/no-explicit-any
    await admin
      .from("documentos")
      .update({
        estado: "pagado",
        stripe_payment: checkoutSession.payment_intent as string,
      })
      .eq("id", documentoId)
      .eq("usuario_id", session.userId);

    // Update payment record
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
