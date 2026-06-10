import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ESTADOS_MEXICO,
  LEGISLACION_POR_ESTADO,
} from "@/config/estados-mexico";

const BASE_URL = "https://www.justiciaparaelpueblo.com";

interface PageProps {
  params: Promise<{ estado: string }>;
}

export function generateStaticParams() {
  return ESTADOS_MEXICO.map((e) => ({ estado: e.id.replace(/_/g, "-") }));
}

function getEstado(param: string) {
  const id = param.replace(/-/g, "_");
  const estado = ESTADOS_MEXICO.find((e) => e.id === id);
  const legislacion = LEGISLACION_POR_ESTADO[id];
  return { estado, legislacion };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { estado: estadoParam } = await params;
  const { estado, legislacion } = getEstado(estadoParam);
  if (!estado) return {};

  const title = `Pensión alimenticia en ${estado.nombre} 2026: ley, juzgado y requisitos | JusticIA para el Pueblo`;
  const description = `Cómo demandar pensión alimenticia en ${estado.nombre}: se tramita como ${legislacion?.viaProcesal.nombreVia ?? "juicio familiar"} con fundamento en ${legislacion?.leySustantiva ?? "la legislación local"}. Requisitos, juzgado competente y demanda en línea desde $998 MXN.`;
  const url = `${BASE_URL}/guias/pension-alimenticia/${estadoParam}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      locale: "es_MX",
      siteName: "JusticIA para el Pueblo",
      images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function GuiaEstadoPage({ params }: PageProps) {
  const { estado: estadoParam } = await params;
  const { estado, legislacion } = getEstado(estadoParam);

  if (!estado || !legislacion) {
    notFound();
  }

  const url = `${BASE_URL}/guias/pension-alimenticia/${estadoParam}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `¿Qué ley regula la pensión alimenticia en ${estado.nombre}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `En ${estado.nombre}, la obligación de dar alimentos está regulada por ${legislacion.leySustantiva}. El procedimiento se rige por ${legislacion.leyAdjetiva}.`,
        },
      },
      {
        "@type": "Question",
        name: `¿Qué tipo de juicio es la demanda de alimentos en ${estado.nombre}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `En ${estado.nombre} la demanda de pensión alimenticia se tramita como ${legislacion.viaProcesal.nombreVia}, ante el juez de lo familiar (o juez mixto/civil donde no existan juzgados familiares) del distrito judicial donde vive quien reclama los alimentos.`,
        },
      },
      {
        "@type": "Question",
        name: `¿Cuánto cuesta demandar pensión alimenticia en ${estado.nombre}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Presentar la demanda ante el juzgado es gratuito. El costo principal suele ser la redacción del escrito: un despacho tradicional cobra entre $8,000 y $25,000 MXN; con JusticIA para el Pueblo generas tu demanda con fundamento en la legislación de ${estado.nombre} por $998 MXN, validada por abogado titulado.`,
        },
      },
      {
        "@type": "Question",
        name: "¿Necesito abogado para presentar la demanda?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "En la mayoría de los estados puedes presentar la demanda por tu propio derecho y el juez debe prevenir que se te designe asesoría si la necesitas. Lo importante es que el escrito cumpla los requisitos de forma: autoridad competente, vía procesal correcta, hechos, fundamento legal, pruebas y petitorio.",
        },
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: BASE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guías de pensión alimenticia",
        item: `${BASE_URL}/guias/pension-alimenticia`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Pensión alimenticia en ${estado.nombre}`,
        item: url,
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav className="flex items-center gap-2 text-sm text-gris-500 mb-8 flex-wrap">
        <Link href="/" className="hover:text-azul-marino transition-colors">
          Inicio
        </Link>
        <span>/</span>
        <Link
          href="/guias/pension-alimenticia"
          className="hover:text-azul-marino transition-colors"
        >
          Pensión alimenticia por estado
        </Link>
        <span>/</span>
        <span className="text-gris-700">{estado.nombre}</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-gris-900 mb-6">
        Pensión alimenticia en {estado.nombre}: ley aplicable, juzgado y
        requisitos (2026)
      </h1>

      <div className="space-y-6 text-[17px] leading-relaxed text-gris-700">
        <p>
          Si vives en <strong>{estado.nombre}</strong> y la persona obligada a
          dar alimentos (para tus hijos o para ti) no cumple, puedes presentar
          una demanda de pensión alimenticia ante el juez de lo familiar.
          Esta guía explica qué ley aplica en tu estado, qué tipo de juicio es
          y qué necesitas para empezar.
        </p>

        <h2 className="text-2xl font-bold text-gris-900 pt-2">
          ¿Qué ley aplica en {estado.nombre}?
        </h2>
        <p>
          La obligación alimentaria en {estado.nombre} está regulada por{" "}
          <strong>{legislacion.leySustantiva}</strong>
          {legislacion.tieneCodigoFamiliar
            ? ", un código familiar autónomo — es decir, tu estado cuenta con legislación familiar propia, separada del código civil."
            : ". En este estado la materia familiar se regula dentro del código civil, no existe un código familiar separado."}{" "}
          El procedimiento (plazos, audiencias, pruebas) se rige por{" "}
          <strong>{legislacion.leyAdjetiva}</strong>.
        </p>

        <h2 className="text-2xl font-bold text-gris-900 pt-2">
          ¿Qué tipo de juicio es?
        </h2>
        <p>
          En {estado.nombre}, la demanda de alimentos se tramita como{" "}
          <strong>{legislacion.viaProcesal.nombreVia}</strong>. Señalar la vía
          procesal correcta en el proemio de la demanda es un requisito de
          forma: si la equivocas, el juzgado puede prevenirte o desechar el
          escrito, lo que retrasa semanas la pensión.
        </p>

        <h2 className="text-2xl font-bold text-gris-900 pt-2">
          ¿Ante qué juzgado se presenta?
        </h2>
        <p>
          Ante el <strong>Juzgado de lo Familiar</strong> (o el juzgado civil o
          mixto en los distritos judiciales donde no hay juzgados familiares)
          del lugar donde vive la persona que reclama los alimentos — no donde
          vive el deudor. Esto protege a quien menos puede trasladarse.
        </p>

        <h2 className="text-2xl font-bold text-gris-900 pt-2">
          Requisitos y documentos
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Identificación oficial (INE) de quien demanda</li>
          <li>Acta de nacimiento de los hijos (acredita el parentesco)</li>
          <li>Acta de matrimonio, si existe</li>
          <li>Comprobante de domicilio</li>
          <li>
            Cualquier indicio de los ingresos del deudor (recibos, capturas,
            nombre de su empleador) — si no los tienes, el juez puede
            investigarlos
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-gris-900 pt-2">
          ¿Cuánto cuesta y cuánto tarda?
        </h2>
        <p>
          Presentar la demanda en el juzgado <strong>es gratuito</strong>. El
          costo real está en la redacción del escrito: un despacho tradicional
          cobra entre $8,000 y $25,000 MXN. Con JusticIA para el Pueblo generas
          tu demanda — con la ley de {estado.nombre}, la vía procesal correcta
          y el formato que aceptan los juzgados — por{" "}
          <strong>$998 MXN</strong>, en unos 10 minutos. Además, desde la
          presentación puedes solicitar una <strong>pensión provisional</strong>{" "}
          mientras dura el juicio.
        </p>

        <div className="bg-azul-marino rounded-2xl p-8 text-white text-center mt-4">
          <h2 className="text-2xl font-bold mb-3">
            Genera tu demanda para {estado.nombre} ahora
          </h2>
          <p className="text-gris-200 mb-6">
            Respondes preguntas sencillas; recibes Word + PDF listos para el
            juzgado. Validado por abogado titulado (cédula 5399015).
          </p>
          <Link
            href="/escribir/demanda-alimentos"
            className="inline-block bg-white text-azul-marino font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            Comenzar mi demanda →
          </Link>
        </div>

        <p className="text-sm text-gris-500 pt-2">
          Esta guía es informativa y no sustituye la asesoría de un abogado.
          Legislación referida: {legislacion.leySustantiva} y{" "}
          {legislacion.leyAdjetiva}, vigentes a 2026.
        </p>

        <p className="text-sm">
          <Link
            href="/guias/pension-alimenticia"
            className="text-azul-marino underline"
          >
            ← Ver guías de los 32 estados
          </Link>{" "}
          ·{" "}
          <Link href="/blog/calculo-pension-alimenticia" className="text-azul-marino underline">
            ¿Cuánto corresponde de pensión? Cálculo y porcentajes
          </Link>
        </p>
      </div>
    </div>
  );
}
