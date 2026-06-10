import type { Metadata } from "next";
import Script from "next/script";
import { headers } from "next/headers";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SessionTimeout } from "@/components/SessionTimeout";
import { OfertaPlan } from "@/components/OfertaPlan";
import SessionGuard from "@/components/SessionGuard";


export const metadata: Metadata = {
  metadataBase: new URL("https://www.justiciaparaelpueblo.com"),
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
  alternates: { canonical: "/" },
  manifest: "/manifest.json",
  icons: {
    apple: "/apple-touch-icon.png",
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    title: "JusticIA para el Pueblo",
    description:
      "Del pueblo y para el pueblo — tu justicia en tus manos. Genera documentos legales correctos respondiendo preguntas sencillas.",
    url: "https://www.justiciaparaelpueblo.com",
    siteName: "JusticIA para el Pueblo",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JusticIA para el Pueblo — Documentos legales con IA validados por abogado titulado",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JusticIA para el Pueblo — Tu justicia en tus manos",
    description:
      "Genera documentos legales correctos sin necesidad de abogado. Demandas, denuncias, amparos y más, desde tu celular.",
    images: ["/og-image.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? "";
  const isArellanoLanding = pathname.startsWith("/arellano-law");

  return (
    <html lang="es" className="h-full antialiased">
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
        {/* La landing /arellano-law tiene su propio Nav y Footer */}
        {!isArellanoLanding && <Header />}
        {!isArellanoLanding && <SessionGuard />}
        {!isArellanoLanding && <SessionTimeout />}
        {!isArellanoLanding && <OfertaPlan />}
        <main className={isArellanoLanding ? "" : "flex-1"}>{children}</main>
        {!isArellanoLanding && <Footer />}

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
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","wig5cp2hem");`,
          }}
        />
        {/* TikTok Pixel — D7O16LBC77UA276UQBFG */}
        <Script
          id="tiktok-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};ttq.load("D7O16LBC77UA276UQBFG");ttq.page()}(window,document,"ttq");`,
          }}
        />
        {/* Meta Pixel — 1363011772329384 */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','1363011772329384');
fbq('track','PageView');`}
        </Script>
      </body>
    </html>
  );
}
