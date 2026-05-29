import Script from "next/script";
import { getPrecio, formatPrecioMXN } from "@/config/precios";

interface ServiceSchemaProps {
  tipoEscrito: string;
  nombre: string;
  descripcion: string;
  serviceType: string;
  ruta: string;
}

export function ServiceSchema({
  tipoEscrito,
  nombre,
  descripcion,
  serviceType,
  ruta,
}: ServiceSchemaProps) {
  const precioCentavos = getPrecio(tipoEscrito);
  const precioPesos = precioCentavos / 100;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: nombre,
    provider: {
      "@type": "LegalService",
      name: "JusticIA para el Pueblo",
      url: "https://justiciaparaelpueblo.com",
    },
    areaServed: { "@type": "Country", name: "México" },
    description: descripcion,
    serviceType: serviceType,
    offers: {
      "@type": "Offer",
      priceCurrency: "MXN",
      price: precioPesos.toString(),
      availability: "https://schema.org/InStock",
      url: `https://justiciaparaelpueblo.com${ruta}`,
    },
  };

  return (
    <Script
      id={`service-schema-${tipoEscrito}`}
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
