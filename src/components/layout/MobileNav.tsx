"use client";

import Link from "next/link";

interface NavLink {
  href: string;
  label: string;
}

interface MobileNavProps {
  abierto: boolean;
  onCerrar: () => void;
  links: NavLink[];
  usuario?: { email: string } | null;
  onLogout?: () => void;
}

export function MobileNav({ abierto, onCerrar, links, usuario, onLogout }: MobileNavProps) {
  if (!abierto) return null;

  return (
    <div className="md:hidden border-t border-gris-200 bg-white">
      <nav className="flex flex-col py-2 px-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onCerrar}
            className="py-3 px-2 text-base font-medium text-gris-700 hover:text-azul-marino hover:bg-gris-50 rounded-lg transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <div className="border-t border-gris-200 my-2" />
        {usuario ? (
          <>
            <div className="py-2 px-2 text-xs text-gris-500 truncate">
              {usuario.email}
            </div>
            <button
              onClick={() => {
                onLogout?.();
                onCerrar();
              }}
              className="py-3 px-2 text-base font-semibold text-rojo-patrio hover:bg-red-50 rounded-lg transition-colors text-left"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link
            href="/auth/login"
            onClick={onCerrar}
            className="py-3 px-2 text-base font-semibold text-azul-marino hover:bg-azul-marino/5 rounded-lg transition-colors"
          >
            Entrar a mi cuenta
          </Link>
        )}
      </nav>
    </div>
  );
}
