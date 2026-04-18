"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandName } from "@/components/BrandName";
import { MobileNav } from "./MobileNav";

interface UsuarioInfo {
  nombre: string;
  planNombre: string;
}

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/aprende", label: "Aprende" },
  { href: "/revision-abogado", label: "Revisión por Abogado", badge: "Próximamente" },
  { href: "/abogados", label: "Plan Abogados" },
  { href: "/mis-documentos", label: "Mis documentos" },
  { href: "/cuenta", label: "Mi cuenta" },
  { href: "/contacto", label: "Contacto" },
];

export function Header() {
  const router = useRouter();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [usuario, setUsuario] = useState<UsuarioInfo | null>(null);

  useEffect(() => {
    async function cargarUsuario() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.usuario) {
            setUsuario({
              nombre: data.usuario.nombre,
              planNombre: data.usuario.planNombre,
            });
          }
        }
      } catch {
        // Not logged in
      }
    }
    cargarUsuario();
  }, []);

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    // Limpiar marcas de sesión para que SessionGuard no interfiera
    sessionStorage.removeItem("session_active");
    localStorage.removeItem("remember_session");
    setUsuario(null);
    window.location.href = "/auth/login";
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
                className="text-sm font-medium text-gris-600 hover:text-azul-marino transition-colors flex items-center gap-1.5"
              >
                {link.label}
                {"badge" in link && link.badge && (
                  <span className="text-[10px] font-semibold bg-dorado/15 text-dorado px-1.5 py-0.5 rounded-full leading-none">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}

            {usuario ? (
              <div className="flex items-center gap-3 ml-2">
                <div className="text-right">
                  <p className="text-sm font-semibold text-azul-marino leading-tight">
                    {usuario.nombre}
                  </p>
                  <p className="text-[10px] text-gris-500 leading-tight">
                    {usuario.planNombre}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-xs font-medium text-rojo-patrio bg-rojo-patrio/10 px-3 py-1.5 rounded-lg hover:bg-rojo-patrio/20 transition-colors"
                  title="Cerrar sesión"
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="text-sm font-medium text-white bg-azul-marino px-4 py-2 rounded-xl hover:bg-azul-marino/90 transition-colors"
              >
                Entrar
              </Link>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            {usuario && (
              <div className="text-right mr-1">
                <p className="text-xs font-semibold text-azul-marino leading-tight">
                  {usuario.nombre.split(" ")[0]}
                </p>
                <p className="text-[9px] text-gris-500 leading-tight">
                  {usuario.planNombre}
                </p>
              </div>
            )}
            <button
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="p-2 rounded-lg hover:bg-gris-100 transition-colors"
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
