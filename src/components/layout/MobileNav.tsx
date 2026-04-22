"use client";

import Link from "next/link";

interface NavLink {
  href: string;
  label: string;
  badge?: string;
}

interface MobileNavProps {
  abierto: boolean;
  onCerrar: () => void;
  links: NavLink[];
  usuario?: { nombre: string; planNombre: string } | null;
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
            className="py-3 px-2 text-base font-medium text-gris-700 hover:text-azul-marino hover:bg-gris-50 rounded-lg transition-colors flex items-center gap-2"
          >
            {link.label}
            {link.badge && (
              <span className="text-[10px] font-semibold bg-dorado/15 text-dorado px-1.5 py-0.5 rounded-full leading-none">
                {link.badge}
              </span>
            )}
          </Link>
        ))}
        <div className="border-t border-gris-200 my-2" />
        {usuario ? (
          <>
            <div className="py-2 px-2">
              <p className="text-sm font-semibold text-azul-marino">{usuario.nombre}</p>
              <p className="text-xs text-gris-500">{usuario.planNombre}</p>
            </div>
            <button
              onClick={() => {
                onCerrar();
                onLogout?.();
              }}
              className="py-3 px-2 text-base font-semibold text-rojo-patrio hover:bg-rojo-patrio/5 rounded-lg transition-colors text-left"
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
