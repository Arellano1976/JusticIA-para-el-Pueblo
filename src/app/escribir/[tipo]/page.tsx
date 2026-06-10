import type { Metadata } from "next";
import { ESCRITOS } from "@/config/escritos";
import { formatPrecioMXN, getPrecio } from "@/config/precios";
import EscribirTipoClient from "./EscribirTipoClient";

const BASE_URL = "https://www.justiciaparaelpueblo.com";

/** Pre-renderiza estáticamente todas las rutas de escritos disponibles */
export function generateStaticParams() {
  return ESCRITOS.filter((e) => e.disponible).map((e) => ({
    tipo: e.id.replace(/_/g, "-"),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tipo: string }>;
}): Promise<Metadata> {
  const { tipo: tipoParam } = await params;
  const tipo = tipoParam.replace(/-/g, "_");
  const escrito = ESCRITOS.find((e) => e.id === tipo);

  if (!escrito || !escrito.disponible) {
    return {
      title: "Documento no disponible | JusticIA para el Pueblo",
      robots: { index: false, follow: true },
    };
  }

  const precio = formatPrecioMXN(getPrecio(escrito.id));
  const title = `${escrito.nombre} en línea — desde ${precio} | JusticIA para el Pueblo`;
  const description = `${escrito.descripcion} Genera tu documento legal en 10 minutos, con fundamento en la legislación de tu estado. Recibes Word + PDF. Precio fijo: ${precio} MXN.`;
  const url = `${BASE_URL}/escribir/${tipoParam}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "es_MX",
      siteName: "JusticIA para el Pueblo",
      images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
  };
}

export default function EscribirTipoPage() {
  return <EscribirTipoClient />;
}
