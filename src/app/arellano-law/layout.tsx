import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, Manrope } from 'next/font/google';
import './arellano.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  variable: '--font-display',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Arellano Law Firm · Firma Legal | En colaboración con JusticIA para el Pueblo',
  description:
    'Firma Legal con +25 años de experiencia en toda la República Mexicana, encabezada por el Mtro. Arturo Arellano Guzmán. Documentos legales con IA respaldados por abogados reales. Pensiones, divorcios, denuncias, amparos desde $498 MXN.',
  alternates: {
    canonical: 'https://www.justiciaparaelpueblo.com/arellano-law',
  },
  openGraph: {
    title: 'Arellano Law Firm · El bufete del pueblo',
    description:
      'Mtro. Arturo Arellano Guzmán · +25 años litigando en toda la República. Documentos legales desde $498 MXN.',
    url: 'https://www.justiciaparaelpueblo.com/arellano-law',
    type: 'website',
    locale: 'es_MX',
    images: [
      {
        url: 'https://www.justiciaparaelpueblo.com/arellano-law/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Arellano Law Firm',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arellano Law Firm',
    description: 'Mtro. Arturo Arellano Guzmán · +25 años litigando en toda la República.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Arellano Law Firm',
  alternateName: 'Firma Legal Arellano',
  description:
    'Firma Legal con más de 25 años de experiencia, encabezada por el Mtro. Arturo Arellano Guzmán. Cobertura en toda la República Mexicana.',
  areaServed: 'MX',
  telephone: '+523311018309',
  url: 'https://www.justiciaparaelpueblo.com/arellano-law',
  priceRange: '$498 - $1,798 MXN',
  founder: {
    '@type': 'Person',
    name: 'Arturo Arellano Guzmán',
    jobTitle: 'Abogado Litigante',
    honorificPrefix: 'Mtro.',
  },
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Jalisco',
    addressCountry: 'MX',
  },
};

export default function ArellanoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${cinzel.variable} ${cormorant.variable} ${manrope.variable} arellano-root`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </div>
  );
}
