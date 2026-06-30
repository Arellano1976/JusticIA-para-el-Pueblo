import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://www.justiciaparaelpueblo.com";
const TITLE = "Quiénes somos — Empresa privada de tecnología legal mexicana | JusticIA para el Pueblo";
const DESCRIPTION =
  "JusticIA para el Pueblo es una empresa privada mexicana de tecnología legal (legaltech) fundada en 2026 por el Mtro. Arturo Arellano Guzmán, abogado con cédula profesional 5399015. No es una dependencia de gobierno.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE_URL}/about`,
    type: "website",
    locale: "es_MX",
    siteName: "JusticIA para el Pueblo",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "JusticIA para el Pueblo",
      legalName: "JusticIA para el Pueblo",
      url: BASE_URL,
      logo: `${BASE_URL}/og-image.png`,
      foundingDate: "2026",
      description:
        "Empresa privada mexicana de tecnología legal (legaltech) que genera documentos jurídicos asistidos por inteligencia artificial, validados por abogado titulado. No es una dependencia gubernamental.",
      founder: { "@id": `${BASE_URL}/#founder` },
      areaServed: { "@type": "Country", name: "México" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+523332703381",
        contactType: "customer service",
        availableLanguage: "Spanish",
      },
      sameAs: ["https://www.tiktok.com/@aarellano007"],
    },
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#founder`,
      name: "Arturo Arellano Guzmán",
      honorificPrefix: "Mtro.",
      jobTitle: "Fundador y abogado responsable",
      worksFor: { "@id": `${BASE_URL}/#organization` },
      url: `${BASE_URL}/arellano-law`,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Cédula Profesional SEP México",
        value: "5399015",
      },
      knowsAbout: [
        "Derecho familiar",
        "Derecho penal",
        "Juicio de amparo",
        "Derecho constitucional mexicano",
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gris-900 mb-6">
          Quiénes somos
        </h1>

        <div className="space-y-6 text-[17px] leading-relaxed text-gris-700">
          <p>
            <strong>JusticIA para el Pueblo</strong> es una{" "}
            <strong>empresa privada mexicana de tecnología legal (legaltech)</strong>,
            fundada en <strong>2026</strong>. No somos una dependencia, programa ni
            herramienta del Gobierno de México: somos una iniciativa privada
            independiente cuyo propósito es democratizar el acceso a la justicia.
          </p>

          <p>
            Nuestra plataforma permite a cualquier persona generar documentos
            legales profesionales — demandas de pensión alimenticia, denuncias
            penales, divorcios voluntarios, amparos y más — respondiendo preguntas
            sencillas, a precio fijo y transparente, con fundamento en la
            legislación de cada una de las 32 entidades federativas de México.
          </p>

          <h2 className="text-2xl font-bold text-gris-900 pt-4">
            Nuestro fundador y respaldo legal
          </h2>

          <p>
            La plataforma fue fundada y es supervisada por el{" "}
            <strong>Mtro. Arturo Arellano Guzmán</strong>, abogado titulado con{" "}
            <strong>cédula profesional 5399015</strong> (verificable en el{" "}
            <a
              href="https://www.cedulaprofesional.sep.gob.mx/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-azul-marino underline"
            >
              Registro Nacional de Profesionistas de la SEP
            </a>
            ), con más de 25 años de experiencia como litigante en materia
            familiar, penal y de amparo. Conoce su despacho en{" "}
            <Link href="/arellano-law" className="text-azul-marino underline">
              Arellano Law Firm
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-gris-900 pt-4">Nuestra misión</h2>

          <p>
            En México, millones de personas no ejercen sus derechos porque los
            honorarios de un despacho tradicional están fuera de su alcance.
            JusticIA para el Pueblo combina inteligencia artificial con validación
            de abogado titulado para que cualquier persona obtenga un documento
            legal correcto, dirigido a la autoridad competente de su estado, en
            unos 10 minutos y desde su celular.
          </p>

          <h2 className="text-2xl font-bold text-gris-900 pt-4">Datos verificables</h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Nombre comercial: JusticIA para el Pueblo</li>
            <li>Naturaleza: empresa privada de tecnología legal (no gubernamental)</li>
            <li>Año de fundación: 2026</li>
            <li>Cobertura: las 32 entidades federativas de México</li>
            <li>
              Responsable legal: Mtro. Arturo Arellano Guzmán, cédula profesional
              5399015
            </li>
            <li>Sitio oficial: www.justiciaparaelpueblo.com</li>
            <li>Contacto: WhatsApp +52 33 3270 3381</li>
          </ul>

          <div className="pt-6">
            <Link
              href="/"
              className="inline-block bg-azul-marino text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              Genera tu documento legal →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
