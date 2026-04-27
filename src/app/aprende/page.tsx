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
  amparo_indirecto_laboral:
    "Protege tus derechos laborales cuando una autoridad del trabajo actúa de forma injusta o viola tus garantías.",
  pension_adulto_mayor:
    "Si tienes 60 años o más y tus hijos no te apoyan económicamente, la ley los obliga a darte una pensión. Este documento le pide al juez que ordene esa pensión a tu favor.",
  guardia_custodia:
    "Si quieres que tus hijos vivan contigo legalmente, necesitas pedir al juez la guarda y custodia. Incluye un régimen de visitas para que los niños también convivan con el otro padre o madre.",
  recurso_apelacion:
    "Cuando un juez dictó una sentencia o resolución con la que no estás de acuerdo, puedes pedir a un tribunal superior que la revise y la cambie. Esto se llama apelación.",
  recurso_revision_amparo:
    "Si un Juez de Distrito negó tu amparo o lo resolvió de forma incorrecta, puedes pedir a un Tribunal Colegiado que revise esa sentencia.",
  queja:
    "Un recurso especial dentro del juicio de amparo para impugnar decisiones procesales: cuando te desechan el amparo, niegan la suspensión, o hay excesos en el cumplimiento.",
};

interface AmparoSubtipo {
  id: string;
  nombre: string;
  icono: string;
  descripcion: string;
}

const amparoIndirectoSubtipos: AmparoSubtipo[] = [
  {
    id: "amparo-laboral",
    nombre: "Amparo indirecto laboral",
    icono: "👷",
    descripcion:
      "Cuando te despidieron injustamente, no te pagan tu salario o prestaciones, o una Junta de Conciliación viola tus derechos como trabajador, puedes pedir un amparo para proteger tus derechos laborales ante un Juez de Distrito.",
  },
  {
    id: "amparo-ordenes-aprehension",
    nombre: "Amparo contra órdenes de aprehensión",
    icono: "🚔",
    descripcion:
      "Si existe una orden de aprehensión en tu contra que consideras injusta o que se dictó sin cumplir los requisitos legales, puedes pedir un amparo para que un Juez Federal revise si esa orden es legal. Este amparo busca proteger tu libertad personal.",
  },
  {
    id: "amparo-foto-infracciones",
    nombre: "Amparo contra foto infracciones",
    icono: "📸",
    descripcion:
      "Si te llegó una multa de tránsito por foto infracción que consideras injusta (no eras tú quien manejaba, la foto no es clara, no te notificaron correctamente), puedes tramitar un amparo. Muchas foto infracciones violan el derecho de audiencia porque no te permiten defenderte antes de cobrarte.",
  },
  {
    id: "amparo-atencion-medica",
    nombre: "Amparo por atención médica",
    icono: "🏥",
    descripcion:
      "Cuando el IMSS, ISSSTE u otra institución de salud pública te niega atención médica, medicamentos, cirugías o tratamientos que necesitas, puedes pedir un amparo. El derecho a la salud está protegido por la Constitución y las instituciones están obligadas a darte atención.",
  },
  {
    id: "amparo-multas",
    nombre: "Amparo contra multas",
    icono: "💸",
    descripcion:
      "Si una autoridad (SAT, municipio, tránsito, etc.) te impuso una multa que consideras excesiva, ilegal o que no cumple con el procedimiento correcto, puedes pedir un amparo. La Constitución prohíbe las multas excesivas y exige que toda multa siga un proceso legal donde puedas defenderte.",
  },
];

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

      {/* Amparo Indirecto - Casos especiales */}
      <section className="mb-16">
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-2">
          Amparo indirecto — Casos más comunes
        </h2>
        <p className="text-gris-600 mb-6">
          El amparo es tu herramienta más poderosa para defenderte cuando una
          autoridad viola tus derechos. Aquí te explicamos los casos más
          frecuentes.
        </p>
        <div className="space-y-4">
          {amparoIndirectoSubtipos.map((subtipo) => (
            <Card key={subtipo.id}>
              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{subtipo.icono}</span>
                <div>
                  <h3 className="font-semibold text-azul-marino mb-2">
                    {subtipo.nombre}
                  </h3>
                  <p className="text-sm text-gris-600 leading-relaxed">
                    {subtipo.descripcion}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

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
