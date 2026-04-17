import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";

const APP_URL = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || "https://www.justiciaparaelpueblo.com";
const db = supabaseAdmin as any;

/**
 * POST /api/stripe/guardar-tarjeta
 * Crea una sesión de Stripe en modo "setup" para guardar tarjeta sin cobrar.
 * El webhook de Stripe notifica cuando se completa y guarda el método de pago.
 */
export async function POST() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado." }, { status: 401 });

  // Obtener o crear customer en Stripe
  const { data: usuario } = await db
    .from("usuarios")
    .select("email, stripe_customer")
    .eq("id", session.userId)
    .single();

  let customerId = usuario?.stripe_customer;
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: session.email,
      metadata: { usuario_id: session.userId },
    });
    customerId = customer.id;
    await db.from("usuarios").update({ stripe_customer: customerId }).eq("id", session.userId);
  }

  // Sesión de Stripe en modo setup para guardar tarjeta
  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "setup",
    customer: customerId,
    payment_method_types: ["card"],
    success_url: `${APP_URL}/cuenta?tarjeta=guardada`,
    cancel_url: `${APP_URL}/cuenta`,
    metadata: { usuario_id: session.userId },
  });

  return NextResponse.json({ url: checkoutSession.url });
}
