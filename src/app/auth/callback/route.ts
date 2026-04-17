import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/mis-documentos";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      // Asegurar que el usuario exista en la tabla 'usuarios'
      const { data: existente } = await supabaseAdmin
        .from("usuarios")
        .select("id")
        .eq("id", data.user.id)
        .single();

      if (!existente) {
        await supabaseAdmin.from("usuarios").insert({
          id: data.user.id,
          email: data.user.email ?? "",
          nombre: data.user.user_metadata?.nombre ?? data.user.email?.split("@")[0] ?? "Usuario",
          password_hash: "", // Supabase Auth maneja la contraseña
          plan: "gratuito",
        });
      }

      // Redirigir a página intermediaria que marca la sesión activa en el navegador
      const separator = next.includes("?") ? "&" : "?";
      return NextResponse.redirect(`${origin}/auth/session-ready?next=${encodeURIComponent(next + separator + "oauth=1")}`);
    }
  }

  // Si algo falla, redirigir al login con mensaje de error
  return NextResponse.redirect(
    `${origin}/auth/login?error=No+pudimos+confirmar+tu+cuenta.+Intenta+registrarte+de+nuevo.`
  );
}
