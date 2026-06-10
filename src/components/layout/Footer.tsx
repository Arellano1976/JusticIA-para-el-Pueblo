import Link from "next/link";
import { BrandName } from "@/components/BrandName";

export function Footer() {
  return (
    <footer className="bg-gris-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <BrandName size="sm" />
            <p className="mt-3 text-sm text-gris-400">
              Del pueblo y para el pueblo — La Justicia en tus manos.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-gris-300 uppercase tracking-wider mb-4">
              Documentos
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/escribir/demanda-alimentos"
                  className="text-sm text-gris-400 hover:text-white transition-colors"
                >
                  Pedir pensión alimenticia
                </Link>
              </li>
              <li>
                <Link
                  href="/escribir/denuncia-mp"
                  className="text-sm text-gris-400 hover:text-white transition-colors"
                >
                  Denunciar un delito
                </Link>
              </li>
              <li>
                <Link
                  href="/escribir/divorcio-voluntario"
                  className="text-sm text-gris-400 hover:text-white transition-colors"
                >
                  Tramitar divorcio
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-sm font-semibold text-gris-300 uppercase tracking-wider mb-4">
              Ayuda
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/aprende"
                  className="text-sm text-gris-400 hover:text-white transition-colors"
                >
                  Aprende sobre tus derechos
                </Link>
              </li>
              <li>
                <Link
                  href="/abogados"
                  className="text-sm text-gris-400 hover:text-white transition-colors"
                >
                  Plan para abogados
                </Link>
              </li>
              <li>
                <Link
                  href="/revision-abogado"
                  className="text-sm text-gris-400 hover:text-white transition-colors"
                >
                  Revisión por Abogado
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-gris-400 hover:text-white transition-colors"
                >
                  Quiénes somos
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-gris-400 hover:text-white transition-colors"
                >
                  Blog legal gratuito
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gris-700 mt-10 pt-6 space-y-4">
          <div className="bg-gris-800 rounded-xl p-4">
            <p className="text-xs text-gris-400 leading-relaxed">
              <span className="font-semibold text-gris-300">Aviso importante:</span>{" "}
              Todos los documentos generados en esta plataforma son elaborados por
              Inteligencia Artificial. Se recomienda que todo documento sea revisado
              por un abogado con cédula profesional antes de ser presentado ante
              cualquier autoridad. JusticIA para el Pueblo no se hace responsable del
              uso que se le dé a los documentos generados. Esta plataforma no
              sustituye la asesoría de un abogado profesional.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gris-500">
              &copy; {new Date().getFullYear()} JusticIA para el Pueblo. Todos los
              derechos reservados.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacidad"
                className="text-xs text-gris-400 hover:text-white transition-colors"
              >
                Aviso de Privacidad
              </Link>
              <p className="text-xs text-gris-500">
                Documentos generados por IA — revisión profesional recomendada.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
