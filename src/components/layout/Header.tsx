"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandName } from "@/components/BrandName";
import { MobileNav } from "./MobileNav";
import { createClient } from "@/lib/supabase/client";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/aprende", label: "Aprende" },
  { href: "/revision-abogado", label: "Revisión por Abogado" },
  { href: "/abogados", label: "Plan Abogados" },
  { href: "/dashboard", label: "Panel Abogados" },
  { href: "/mis-documentos", label: "Mis documentos" },
];

export function Header() {
  const router = useRouter();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [usuario, setUsuario] = useState<{ email: string } | null>(null);
  const [cargandoAuth, setCargandoAuth] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function checkUser() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setUsuario({ email: session.user.email || "" });
        } else {
          setUsuario(null);
        }
      } catch {
        setUsuario(null);
      } finally {
        setCargandoAuth(false);
      }
    }

    checkUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          setUsuario({ email: session.user.email || "" });
        } else {
          setUsuario(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUsuario(null);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gris-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <BrandName size="sm" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gris-600 hover:text-azul-marino transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {!cargandoAuth && (
              usuario ? (
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gris-500 max-w-[150px] truncate">
                    {usuario.email}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium text-rojo-patrio hover:text-rojo-patrio/80 transition-colors"
                  >
                    Cerrar sesión
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth/login"
                  className="text-sm font-medium text-white bg-azul-marino px-4 py-2 rounded-xl hover:bg-azul-marino/90 transition-colors"
                >
                  Entrar
                </Link>
              )
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden p-2 rounded-lg hover:bg-gris-100 transition-colors"
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          >
            {menuAbierto ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <MobileNav
        abierto={menuAbierto}
        onCerrar={() => setMenuAbierto(false)}
        links={navLinks}
        usuario={usuario}
        onLogout={handleLogout}
      />
    </header>
  );
}
