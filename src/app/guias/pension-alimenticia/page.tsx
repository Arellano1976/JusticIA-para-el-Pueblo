import type { Metadata } from "next";
import Link from "next/link";
import { ESTADOS_MEXICO } from "@/config/estados-mexico";

const BASE_URL = "https://www.justiciaparaelpueblo.com";
const TITLE = "Pensión alimenticia por estado: guías 2026 para los 32 estados de México | JusticIA para el Pueblo";
const DESCRIPTION =
  "Guías de pensión alimenticia para cada estado de México: ley aplicable, vía procesal, juzgado competente, requisitos y costos. Genera tu demanda desde $998 MXN.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/guias/pension-alimenticia` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE_URL}/guias/pension-alimenticia`,
    type: "website",
    locale: "es_MX",
    siteName: "JusticIA para el Pueblo",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function GuiasPensionPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-14">
      <h1 className="text-3xl md:text-4xl font-bold text-gris-900 mb-4">
        Pensión alimenticia en México: guía por estado (2026)
      </h1>
      <p className="text-gris-700 leading-relaxed mb-3">
        La obligación de dar alimentos existe en toda la República, pero{" "}
        <strong>cada estado tiene su propia ley y su propia vía procesal</strong>:
        en algunos se tramita como juicio oral familiar, en otros como
        controversia del orden familiar o juicio sumario civil. Presentar la
        demanda con la ley o la vía equivocada provoca prevenciones y retrasos.
      </p>
      <p className="text-gris-700 leading-relaxed mb-8">
        Elige tu estado para conocer la ley aplicable, el tipo de juicio, el
        juzgado competente, los requisitos y cómo generar tu demanda en línea.
      </p>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {ESTADOS_MEXICO.map((e) => (
          <li key={e.id}>
            <Link
              href={`/guias/pension-alimenticia/${e.id.replace(/_/g, "-")}`}
              className="block border border-gris-200 rounded-xl px-4 py-3 text-azul-marino font-medium hover:border-azul-marino hover:bg-gris-50 transition-colors"
            >
              Pensión alimenticia en {e.nombre} →
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 bg-azul-marino rounded-2xl p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-3">Genera tu demanda hoy</h2>
        <p className="text-gris-200 mb-6">
          Con la ley y el juzgado correctos de tu estado. Lista en 10 minutos,
          desde $998 MXN.
        </p>
        <Link
          href="/escribir/demanda-alimentos"
          className="inline-block bg-white text-azul-marino font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity"
        >
          Comenzar mi demanda →
        </Link>
      </div>
    </div>
  );
}
