import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function RevisionAbogadoPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-2xl md:text-4xl font-bold text-gris-900 mb-4">
          Revisión por Abogado
        </h1>
        <p className="text-lg text-gris-600 max-w-2xl mx-auto">
          Si prefieres que un abogado humano, con cédula profesional, revise tu
          documento generado por IA antes de presentarlo, este servicio es para
          ti.
        </p>
      </div>

      {/* Pricing card */}
      <div className="bg-white border-2 border-dorado rounded-2xl p-8 md:p-10 max-w-lg mx-auto mb-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-dorado/10 text-dorado px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Abogado con cédula profesional
          </div>
          <div className="text-4xl font-bold text-azul-marino mb-1">
            $30 <span className="text-lg font-normal text-gris-500">MXN por página</span>
          </div>
          <p className="text-sm text-gris-500">
            El costo se calcula según el número de páginas de tu documento
          </p>
        </div>

        <ul className="space-y-4 mb-8">
          {[
            "Revisión completa por un abogado titulado con cédula profesional",
            "Verificación de que el documento cumple todos los requisitos legales",
            "Corrección de errores de forma y fondo si los hubiera",
            "Sugerencias para fortalecer tu documento",
            "Respuesta en un máximo de 48 horas hábiles",
            "Constancia de revisión firmada por el abogado revisor",
          ].map((beneficio, i) => (
            <li key={i} className="flex items-start gap-3 text-gris-700">
              <span className="text-dorado font-bold mt-0.5">&#10003;</span>
              {beneficio}
            </li>
          ))}
        </ul>

        <Link
          href="/auth/registro"
          className="flex items-center justify-center w-full px-8 py-4 rounded-xl bg-azul-marino text-white font-semibold text-lg hover:bg-azul-marino/90 transition-colors min-h-[56px]"
        >
          Solicitar revisión
        </Link>
      </div>

      {/* How it works */}
      <section className="mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-8 text-center">
          ¿Cómo funciona?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              paso: "1",
              titulo: "Genera tu documento",
              desc: "Crea tu documento con nuestra plataforma de IA como lo harías normalmente.",
            },
            {
              paso: "2",
              titulo: "Solicita la revisión",
              desc: "Selecciona la opción 'Revisión por Abogado' al momento de descargar tu documento. El costo es de $30 MXN por página.",
            },
            {
              paso: "3",
              titulo: "Recibe tu documento revisado",
              desc: "En máximo 48 horas hábiles, un abogado con cédula profesional revisará y, si es necesario, corregirá tu documento.",
            },
          ].map((item) => (
            <Card key={item.paso}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-dorado/10 text-dorado flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.paso}
                </div>
                <h3 className="text-base font-semibold text-gris-900 mb-2">
                  {item.titulo}
                </h3>
                <p className="text-sm text-gris-600">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-6 text-center">
          Preguntas sobre este servicio
        </h2>
        <div className="max-w-2xl mx-auto space-y-4">
          {[
            {
              p: "¿Quién revisa mi documento?",
              r: "Un abogado titulado con cédula profesional vigente expedida por la Dirección General de Profesiones de la SEP.",
            },
            {
              p: "¿Cuánto cuesta la revisión?",
              r: "El costo es de $30 MXN por cada página del documento generado. Por ejemplo, si tu documento tiene 5 páginas, el costo sería de $150 MXN.",
            },
            {
              p: "¿Cuánto tarda la revisión?",
              r: "El abogado revisará tu documento en un máximo de 48 horas hábiles a partir del pago.",
            },
            {
              p: "¿Qué pasa si el abogado encuentra errores?",
              r: "El abogado corregirá los errores que encuentre y te entregará el documento corregido listo para presentar, sin costo adicional.",
            },
            {
              p: "¿Es obligatorio solicitar la revisión?",
              r: "No. La revisión es completamente opcional. Puedes presentar tu documento sin revisión si así lo prefieres. Sin embargo, para trámites complejos como amparos, recomendamos la revisión profesional.",
            },
          ].map((faq, i) => (
            <div key={i} className="border border-gris-200 rounded-xl p-4">
              <h3 className="font-medium text-gris-900 mb-1">{faq.p}</h3>
              <p className="text-sm text-gris-600">{faq.r}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
