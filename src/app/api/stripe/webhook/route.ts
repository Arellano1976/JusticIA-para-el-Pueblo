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

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const documentoId = session.metadata?.documento_id;
    const usuarioId = session.metadata?.usuario_id;

    if (documentoId && usuarioId) {
      const admin = supabaseAdmin as any; // eslint-disable-line @typescript-eslint/no-explicit-any
      // Update document status to paid
      await admin
        .from("documentos")
        .update({
          estado: "pagado",
          stripe_payment: session.payment_intent as string,
        })
        .eq("id", documentoId);

      // Update payment record
      await admin
        .from("pagos")
        .update({
          estado: "completado",
          stripe_payment: session.payment_intent as string,
        })
        .eq("stripe_session", session.id);
    }
  }

  return NextResponse.json({ received: true });
}
