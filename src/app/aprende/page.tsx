import { ESCRITOS as CATALOGO_ESCRITOS } from "@/config/escritos";
import { Card } from "@/components/ui/Card";
import { FAQ } from "@/components/FAQ";
import { CalculadoraPlazos } from "@/components/CalculadoraPlazos";
import Link from "next/link";

const explicaciones: Record<string, string> = {
  demanda_alimentos:
    "Cuando alguien que tiene la obligación de mantenerte (papá, mamá o ex pareja) no te da dinero para comida, ropa, escuela o salud, puedes pedirle al juez que lo obligue a pagarte.",
  denuncia_mp:
    "Si fuiste víctima de un delito como robo, amenazas, fraude o golpes, puedes ir al Ministerio Público a denunciar para que investiguen y castiguen al responsable.",
  divorcio_voluntario:
    "Cuando tú y tu pareja están de acuerdo en separarse legalmente, pueden hacer un divorcio voluntario. Es más rápido y económico que un divorcio donde no hay acuerdo.",
  querella:
    "Similar a una denuncia, pero para delitos que solo se investigan si tú lo pides. Por ejemplo: amenazas, daño a tu propiedad o fraude.",
  contestacion_demanda:
    "Si te llegó una demanda y tienes que responder al juez, este documento te ayuda a dar tu versión de los hechos y defenderte.",
  amparo_indirecto_penal:
    "Un recurso especial para proteger tus derechos cuando una autoridad penal actúa de forma injusta o viola tus garantías.",
  amparo_indirecto_familiar:
    "Un recurso para proteger tus derechos familiares cuando un juez toma una decisión que consideras injusta.",
};

export default function AprendePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-2">
        Aprende sobre tus derechos
      </h1>
      <p className="text-gris-600 mb-10">
        Aquí te explicamos cada tipo de documento, para qué sirve y cuándo lo
        necesitas. Todo en palabras simples.
      </p>

      {/* Document type cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
        {CATALOGO_ESCRITOS.filter((e) => e.fase <= 2).map((escrito) => (
          <Card key={escrito.id} hover>
            <Link
              href={`/aprende/${escrito.id.replace(/_/g, "-")}`}
              className="block"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">{escrito.icono}</span>
                <div>
                  <h3 className="font-semibold text-gris-900 mb-1">
                    {escrito.nombre}
                  </h3>
                  <p className="text-sm text-gris-600">
                    {explicaciones[escrito.id] || escrito.descripcion}
                  </p>
                </div>
              </div>
            </Link>
          </Card>
        ))}
      </div>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-6">
          Preguntas frecuentes
        </h2>
        <FAQ />
      </section>

      {/* Calculadora de plazos */}
      <section className="mb-16">
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-6">
          Calculadora de plazos
        </h2>
        <CalculadoraPlazos />
      </section>

      {/* Directorio */}
      <section>
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-4">
          Directorio de juzgados y fiscalías
        </h2>
        <p className="text-sm text-gris-600 mb-4">
          Busca el juzgado o fiscalía más cercano a tu domicilio para presentar
          tu documento.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="https://www.poderjudicialfederacion.gob.mx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-4 rounded-xl border border-gris-200 hover:border-azul-marino/30 hover:bg-gris-50 transition-colors"
          >
            <span className="text-xl">&#127963;</span>
            <div>
              <p className="text-sm font-medium text-gris-900">
                Poder Judicial Federal
              </p>
              <p className="text-xs text-gris-500">
                Juzgados de Distrito y Tribunales
              </p>
            </div>
          </a>
          <a
            href="https://www.gob.mx/fgr"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-4 rounded-xl border border-gris-200 hover:border-azul-marino/30 hover:bg-gris-50 transition-colors"
          >
            <span className="text-xl">&#128110;</span>
            <div>
              <p className="text-sm font-medium text-gris-900">
                Fiscalía General de la República
              </p>
              <p className="text-xs text-gris-500">
                Denuncias federales
              </p>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
