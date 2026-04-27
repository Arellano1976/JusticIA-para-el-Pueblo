import Link from "next/link";
import { BrandName } from "@/components/BrandName";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" },
  { href: "/", label: "Generar documento", icon: "M12 4v16m8-8H4" },
  { href: "/mis-documentos", label: "Mis documentos", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { href: "/dashboard/perfil", label: "Perfil", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { href: "/dashboard/cancelar", label: "Cancelar plan", icon: "M6 18L18 6M6 6l12 12" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-8rem)]">
      {/* Mobile top tabs */}
      <div className="md:hidden border-b border-gris-200 bg-white overflow-x-auto">
        <div className="flex px-4 gap-1 py-2">
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex-shrink-0 px-3 py-2 text-xs font-medium text-gris-600 hover:text-azul-marino hover:bg-azul-marino/5 rounded-lg transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden md:flex md:flex-col md:w-64 md:min-h-[calc(100vh-8rem)] border-r border-gris-200 bg-white">
          <div className="p-6 border-b border-gris-200">
            <BrandName size="sm" />
            <p className="mt-1 text-xs font-semibold tracking-wider uppercase text-dorado">
              Panel de Abogados
            </p>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1">
            {sidebarLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gris-600 hover:text-azul-marino hover:bg-azul-marino/5 rounded-xl transition-colors group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gris-400 group-hover:text-azul-marino transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={link.icon}
                  />
                </svg>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="p-4 mx-3 mb-4 rounded-xl bg-gradient-to-br from-azul-marino to-azul-marino/80 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-dorado">
              Soporte Premium
            </p>
            <p className="mt-1 text-xs text-white/80">
              Escribe a soporte@justicia-pueblo.mx para asistencia prioritaria.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
