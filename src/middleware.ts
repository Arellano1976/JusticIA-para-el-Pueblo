import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { ADMIN_EMAILS } from "@/config/admin";

// ── Inyectar x-pathname en todas las respuestas para que
//    app/layout.tsx pueda leerlo con headers() de next/headers
function injectPathname(request: NextRequest, response: NextResponse) {
  response.headers.set("x-pathname", request.nextUrl.pathname);
  return response;
}

// Rutas que requieren autenticacion
// NOTA: /escribir, /vista-previa, /api/generar-documento, /pago, /api/descargar
// y /api/stripe son públicas — el pago y descarga funcionan sin cuenta.
// El registro solo es obligatorio para ver el historial en /mis-documentos.
const RUTAS_PROTEGIDAS = [
  "/mis-documentos",
  "/api/mis-documentos",
  "/api/upgrade-plan",
  "/api/auth/actualizar-plan",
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
    return injectPathname(request, NextResponse.next());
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

  injectPathname(request, supabaseResponse);
  return supabaseResponse;
}

export const config = {
  matcher: [
    // Rutas protegidas y admin
    "/mis-documentos",
    "/mis-documentos/:path*",
    "/api/mis-documentos",
    "/api/upgrade-plan",
    "/api/auth/actualizar-plan",
    "/elegir-plan",
    "/admin",
    "/admin/:path*",
    "/api/admin/:path*",
    // Todas las rutas de página para inyectar x-pathname
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
