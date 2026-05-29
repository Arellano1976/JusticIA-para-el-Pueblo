import { EscritoCard } from "@/components/EscritoCard";
import { ESCRITOS as CATALOGO_ESCRITOS } from "@/config/escritos";
import { formatPrecioMXN, getPrecio } from "@/config/precios";
import Link from "next/link";
import Script from "next/script";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "JusticIA para el Pueblo",
  "alternateName": "JusticIA",
  "url": "https://justiciaparaelpueblo.com",
  "logo": "https://www.justiciaparaelpueblo.com/arellano-law/og-image.jpg",
  "description": "Plataforma mexicana fundada en 2026 que genera documentos legales asistidos por inteligencia artificial: demandas de pensión alimenticia, amparos, divorcios y trámites jurídicos a precio fijo y accesible. Democratiza el acceso a la justicia para ciudadanos mexicanos en las 32 entidades federativas.",
  "foundingDate": "2026",
  "areaServed": { "@type": "Country", "name": "México" },
  "availableLanguage": "Spanish",
  "priceRange": "$",
  "serviceType": [
    "Generación de demandas legales con IA",
    "Demanda de pensión alimenticia",
    "Amparo",
    "Documentos jurídicos asistidos por inteligencia artificial",
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+523311018309",
    "contactType": "customer service",
    "availableLanguage": "Spanish",
    "areaServed": "MX",
  },
  "sameAs": ["https://www.tiktok.com/@aarellano007"],
};

export default function HomePage() {
  const escritosFase1 = CATALOGO_ESCRITOS.filter((e) => e.fase === 1);
  const escritosFase2 = CATALOGO_ESCRITOS.filter((e) => e.fase === 2);

  return (
    <div className="min-h-screen">
      <Script
        id="org-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      {/* Hero — compacto para que los servicios sean visibles sin scroll */}
      <section className="bg-gradient-to-b from-azul-marino to-azul-marino/90 text-white py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-white">Justic</span>
            <span className="text-rojo-patrio">IA</span>
            <span className="text-white"> para el Pueblo</span>
          </h1>
          <p className="text-base md:text-lg text-blue-100 max-w-2xl mx-auto">
            Genera documentos legales sin abogado — desde $498 MXN, listo para presentar.
          </p>
        </div>
      </section>

      {/* Document types — primero para TikTok traffic */}
      <section id="escritos" className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gris-900 mb-4">
            ¿Qué necesitas hacer hoy?
          </h2>
          <p className="text-center text-gris-500 mb-12 max-w-xl mx-auto">
            Elige el tipo de documento que necesitas. Te guiamos paso a paso.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {escritosFase1.map((escrito) => {
              const precio = getPrecio(escrito.id);
              return (
                <EscritoCard
                  key={escrito.id}
                  id={escrito.id}
                  nombre={escrito.nombre}
                  descripcion={escrito.descripcion}
                  icono={escrito.icono}
                  precio={precio > 0 ? formatPrecioMXN(precio) : ""}
                  disponible={escrito.disponible}
                />
              );
            })}
          </div>

          {escritosFase2.length > 0 && (
            <>
              <h3 className="text-lg font-semibold text-gris-700 mb-6 text-center">
                Próximamente disponibles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {escritosFase2.map((escrito) => {
                  const precio = getPrecio(escrito.id);
                  return (
                    <EscritoCard
                      key={escrito.id}
                      id={escrito.id}
                      nombre={escrito.nombre}
                      descripcion={escrito.descripcion}
                      icono={escrito.icono}
                      precio={precio > 0 ? formatPrecioMXN(precio) : ""}
                      disponible={escrito.disponible}
                    />
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="py-12 bg-gris-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gris-900 mb-12">
            Así de fácil funciona
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                paso: "1",
                titulo: "Elige tu documento",
                desc: "Selecciona qué necesitas: Pensión alimenticia, Denuncia, Divorcio, Amparo y más.",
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

      {/* Revisión por Abogado */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-dorado rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-dorado/10 text-dorado px-3 py-1 rounded-full text-xs font-semibold mb-4">
                Nuevo servicio
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gris-900 mb-3">
                Revisión por Abogado
              </h2>
              <p className="text-gris-600 mb-4">
                ¿Quieres que un abogado humano, con cédula profesional, revise tu
                documento antes de presentarlo? Por solo <strong>$30 MXN por
                página</strong>, un especialista verifica que todo esté correcto.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gris-700">
                  <span className="text-dorado">&#10003;</span>
                  Abogado titulado con cédula profesional
                </li>
                <li className="flex items-center gap-2 text-sm text-gris-700">
                  <span className="text-dorado">&#10003;</span>
                  Respuesta en máximo 48 horas hábiles
                </li>
                <li className="flex items-center gap-2 text-sm text-gris-700">
                  <span className="text-dorado">&#10003;</span>
                  Correcciones incluidas sin costo extra
                </li>
              </ul>
              <Link
                href="/revision-abogado"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-dorado text-azul-marino font-semibold hover:bg-dorado/90 transition-colors min-h-[48px]"
              >
                Conocer más &rarr;
              </Link>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-2">&#128101;</div>
              <div className="text-3xl font-bold text-azul-marino">$30</div>
              <div className="text-sm text-gris-500">MXN / página</div>
            </div>
          </div>
        </div>
      </section>

      {/* Abogados CTA */}
      <section className="py-16 bg-azul-marino text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            ¿Eres abogado(a)?
          </h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Por solo $499 MXN al mes con documentos ilimitados. Incluye tu logo
            en cada documento, soporte prioritario y accede al historial completo.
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
