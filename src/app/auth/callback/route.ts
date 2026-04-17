import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/mis-documentos";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Redirigir al usuario a la página destino después de confirmar
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // Si algo falla, redirigir al login con mensaje de error
  return NextResponse.redirect(
    `${origin}/auth/login?error=No+pudimos+confirmar+tu+cuenta.+Intenta+registrarte+de+nuevo.`
  );
}
