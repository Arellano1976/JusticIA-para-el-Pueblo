import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SessionTimeout } from "@/components/SessionTimeout";
import { OfertaPlan } from "@/components/OfertaPlan";
import SessionGuard from "@/components/SessionGuard";

export const metadata: Metadata = {
  title: "JusticIA para el Pueblo — Tu justicia en tus manos",
  description:
    "Genera documentos legales correctos sin necesidad de abogado. Demandas, denuncias, amparos y más, desde tu celular.",
  keywords: [
    "documentos legales México",
    "demanda de alimentos",
    "denuncia ministerio público",
    "divorcio voluntario",
    "amparo",
    "justicia ciudadana",
  ],
  openGraph: {
    title: "JusticIA para el Pueblo",
    description:
      "Del pueblo y para el pueblo — tu justicia en tus manos. Genera documentos legales correctos respondiendo preguntas sencillas.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      {/* Google Tag Manager — script */}
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NJT67W25');`,
        }}
      />
      {/* Microsoft Clarity */}
      <Script
        id="clarity-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","CLARITY_ID_PENDIENTE");`,
        }}
      />
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Google Tag Manager — noscript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NJT67W25"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header />
        <SessionGuard />
        <SessionTimeout />
        <OfertaPlan />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
