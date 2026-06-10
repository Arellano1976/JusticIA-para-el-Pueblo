import type { Metadata } from "next";
import LPClient from "./Client";
import { faqs } from "./faqs";

const BASE_URL = "https://www.justiciaparaelpueblo.com";
const URL_PAGE = `${BASE_URL}/lp/denuncia-sin-abogado`;
const TITLE = "Denuncia ante el Ministerio Público sin abogado — $498 MXN | JusticIA para el Pueblo";
const DESCRIPTION = "Presenta tu denuncia penal sin pagar abogado. Documento con fundamento en el Código Penal de tu estado, aceptado por las Fiscalías mexicanas. Listo en 10 minutos, Word + PDF.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PAGE },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL_PAGE,
    type: "website",
    locale: "es_MX",
    siteName: "JusticIA para el Pueblo",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${BASE_URL}/og-image.png`],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <LPClient />
    </>
  );
}
