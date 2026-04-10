import { EscritoCard } from "@/components/EscritoCard";
import { ESCRITOS as CATALOGO_ESCRITOS } from "@/config/escritos";
import { formatPrecioMXN, getPrecio } from "@/config/precios";
import Link from "next/link";

export default function HomePage() {
  const escritosFase1 = CATALOGO_ESCRITOS.filter((e) => e.fase === 1);
  const escritosFase2 = CATALOGO_ESCRITOS.filter((e) => e.fase === 2);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-azul-marino to-azul-marino/90 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-white">Justic</span>
            <span className="text-rojo-patrio">IA</span>
            <span className="text-white"> para el Pueblo</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-2 max-w-2xl mx-auto">
            Del pueblo y para el pueblo — tu justicia en tus manos
          </p>
          <p className="text-base text-blue-200 max-w-xl mx-auto mb-8">
            Genera documentos legales correctos sin necesidad de abogado.
            Responde unas preguntas sencillas y obtén tu documento listo para
            presentar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#escritos"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-rojo-patrio text-white font-semibold text-lg hover:bg-rojo-patrio/90 transition-colors min-h-[56px]"
            >
              Crear mi documento
            </a>
            <Link
              href="/aprende"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white/10 text-white font-semibold text-lg hover:bg-white/20 transition-colors min-h-[56px] border border-white/20"
            >
              Quiero aprender primero
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-gris-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gris-900 mb-12">
            Así de fácil funciona
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                paso: "1",
                titulo: "Elige tu documento",
                desc: "Selecciona qué necesitas: pensión alimenticia, denuncia, divorcio y más.",
              },
              {
                paso: "2",
                titulo: "Responde las preguntas",
                desc: "Contesta en tus propias palabras. Nosotros lo convertimos en lenguaje legal.",
              },
              {
                paso: "3",
                titulo: "Descarga y presenta",
                desc: "Recibe tu documento en Word y PDF, listo para llevar al juzgado.",
              },
            ].map((item) => (
              <div key={item.paso} className="text-center">
                <div className="w-14 h-14 rounded-full bg-azul-marino text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.paso}
                </div>
                <h3 className="text-lg font-semibold text-gris-900 mb-2">
                  {item.titulo}
                </h3>
                <p className="text-sm text-gris-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document types */}
      <section id="escritos" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gris-900 mb-4">
            ¿Qué necesitas hacer hoy?
          </h2>
          <p className="text-center text-gris-500 mb-12 max-w-xl mx-auto">
            Elige el tipo de documento que necesitas. Te guiamos paso a paso.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {escritosFase1.map((escrito) => (
              <EscritoCard
                key={escrito.id}
                id={escrito.id}
                nombre={escrito.nombre}
                descripcion={escrito.descripcion}
                icono={escrito.icono}
                precio={formatPrecioMXN(getPrecio(escrito.id))}
                disponible={escrito.disponible}
              />
            ))}
          </div>

          {escritosFase2.length > 0 && (
            <>
              <h3 className="text-lg font-semibold text-gris-700 mb-6 text-center">
                Próximamente disponibles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {escritosFase2.map((escrito) => (
                  <EscritoCard
                    key={escrito.id}
                    id={escrito.id}
                    nombre={escrito.nombre}
                    descripcion={escrito.descripcion}
                    icono={escrito.icono}
                    precio={formatPrecioMXN(getPrecio(escrito.id))}
                    disponible={escrito.disponible}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA + Learn */}
      <section className="py-16 bg-gris-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gris-900 mb-4">
            ¿No sabes qué documento necesitas?
          </h2>
          <p className="text-gris-600 mb-8 max-w-xl mx-auto">
            En nuestra sección Aprende te explicamos cada tipo de documento, cuándo
            usarlo y cómo presentarlo. Todo en palabras simples.
          </p>
          <Link
            href="/aprende"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-azul-marino text-white font-semibold text-lg hover:bg-azul-marino/90 transition-colors min-h-[56px]"
          >
            Ir a la sección Aprende
          </Link>
        </div>
      </section>

      {/* Abogados CTA */}
      <section className="py-16 bg-azul-marino text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            ¿Eres abogado(a)?
          </h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Con el Plan Abogados generas documentos ilimitados por $499 MXN al
            mes. Incluye tu logo en cada documento y accede al historial
            completo.
          </p>
          <Link
            href="/abogados"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-dorado text-azul-marino font-semibold text-lg hover:bg-dorado/90 transition-colors min-h-[56px]"
          >
            Conocer el Plan Abogados
          </Link>
        </div>
      </section>
    </div>
  );
}
