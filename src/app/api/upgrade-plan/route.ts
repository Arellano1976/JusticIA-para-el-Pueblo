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

    const { plan } = await request.json();

    if (!plan || plan !== "mensual") {
      return NextResponse.json(
        { error: "Plan no válido." },
        { status: 400 }
      );
    }

    const precios: Record<string, number> = {
      mensual: 49900, // $499 MXN
    };

    const nombres: Record<string, string> = {
      mensual: "Plan Mensual — Documentos ilimitados",
    };

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Create Stripe Checkout Session for subscription
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      currency: "mxn",
      line_items: [
        {
          price_data: {
            currency: "mxn",
            product_data: {
              name: nombres[plan],
              description: `Suscripción mensual — JusticIA para el Pueblo`,
            },
            unit_amount: precios[plan],
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${appUrl}/upgrade-exito?plan=${plan}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/abogados`,
      metadata: {
        usuario_id: session.userId,
        plan: plan,
      },
      customer_email: session.email,
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error("Error creating upgrade session:", error);
    return NextResponse.json(
      { error: "Error al procesar el cambio de plan." },
      { status: 500 }
    );
  }
}
