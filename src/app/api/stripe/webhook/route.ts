import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { supabaseAdmin } from "@/lib/supabase/admin";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header." },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Invalid signature." },
      { status: 400 }
    );
  }

  const admin = supabaseAdmin as any;

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const documentoId = session.metadata?.documento_id;
    const usuarioId = session.metadata?.usuario_id;

    // ── Pago de documento ──────────────────────────────────────────────────
    // usuarioId puede ser "" para pagos anónimos — solo requerimos documentoId
    if (session.mode === "payment" && documentoId) {
      await admin
        .from("documentos")
        .update({ estado: "pagado", stripe_payment: session.payment_intent as string })
        .eq("id", documentoId);

      await admin
        .from("pagos")
        .update({ estado: "completado", stripe_payment: session.payment_intent as string })
        .eq("stripe_session", session.id);
    }

    // ── Tarjeta guardada (Setup) ───────────────────────────────────────────
    if (session.mode === "setup" && usuarioId && session.setup_intent) {
      try {
        const setupIntent = await stripe.setupIntents.retrieve(
          session.setup_intent as string,
          { expand: ["payment_method"] }
        );

        const pm = setupIntent.payment_method as Stripe.PaymentMethod;
        if (pm && pm.card) {
          // Desactivar tarjetas anteriores
          await admin
            .from("stripe_metodos_pago")
            .update({ activo: false })
            .eq("usuario_id", usuarioId);

          await admin.from("stripe_metodos_pago").insert({
            usuario_id: usuarioId,
            stripe_customer_id: session.customer as string,
            stripe_payment_method_id: pm.id,
            ultimo4: pm.card.last4,
            marca: pm.card.brand,
            activo: true,
          });
        }
      } catch (e) {
        console.error("Error guardando tarjeta:", e);
      }
    }
  }

  return NextResponse.json({ received: true });
}
