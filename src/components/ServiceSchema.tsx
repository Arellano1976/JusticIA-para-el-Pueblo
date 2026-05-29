import { getPrecio } from "@/config/precios";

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

  // Native <script> instead of next/script <Script>.
  // Reason: this component is imported into a "use client" page
  // (src/app/escribir/[tipo]/page.tsx). next/script with strategy="afterInteractive"
  // is injected client-side after hydration, so AI crawlers without JS
  // execution (GPTBot, ClaudeBot, PerplexityBot, Applebot-Extended) never
  // see the schema. Native <script type="application/ld+json"> renders
  // into the server HTML even from a client component.
  return (
    <script
      id={`service-schema-${tipoEscrito}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
