import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { ADMIN_EMAILS } from "@/config/admin";

// Rutas que requieren autenticacion
// NOTA: /escribir, /vista-previa y /api/generar-documento son públicas —
// el registro solo es obligatorio en /pago (antes del cobro).
const RUTAS_PROTEGIDAS = [
  "/mis-documentos",
  "/pago",
  "/api/descargar",
  "/api/mis-documentos",
  "/api/upgrade-plan",
  "/api/auth/actualizar-plan",
  "/api/stripe",
  "/elegir-plan",
];

// Rutas exclusivas del administrador
const RUTAS_ADMIN = [
  "/admin",
  "/api/admin",
];

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Excluir webhook de Stripe (lo llaman los servidores de Stripe, no el usuario)
  if (pathname === "/api/stripe/webhook") {
    return NextResponse.next();
  }

  const esRutaAdmin = RUTAS_ADMIN.some(
    (ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`)
  );

  const esRutaProtegida = RUTAS_PROTEGIDAS.some(
    (ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`)
  );

  if (!esRutaProtegida && !esRutaAdmin) {
    return NextResponse.next();
  }

  // Crear respuesta base y cliente Supabase SSR (refresca la sesión automáticamente)
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Verificar sesión activa
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Necesitas iniciar sesión." },
        { status: 401 }
      );
    }
    // Rutas admin sin sesión → redirigir al inicio (no al login con redirect=/admin)
    // El admin puede iniciar sesión desde el botón "Entrar" del header.
    if (esRutaAdmin) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.search = "";
      return NextResponse.redirect(url);
    }
    const url = request.nextUrl.clone();
    url.pathname = "/auth/login";
    url.searchParams.set("redirect", pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }

  // Para rutas admin, verificar que el email sea del administrador
  if (esRutaAdmin) {
    const email = user.email ?? "";
    if (!ADMIN_EMAILS.includes(email.toLowerCase())) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json(
          { error: "Acceso denegado. Solo para administradores." },
          { status: 403 }
        );
      }
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/mis-documentos",
    "/mis-documentos/:path*",
    "/pago",
    "/pago/:path*",
    "/api/descargar",
    "/api/descargar/:path*",
    "/api/mis-documentos",
    "/api/upgrade-plan",
    "/api/auth/actualizar-plan",
    "/api/stripe/:path*",
    "/elegir-plan",
    "/admin",
    "/admin/:path*",
    "/api/admin/:path*",
  ],
};
