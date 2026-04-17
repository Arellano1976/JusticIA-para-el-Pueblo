import type { Metadata } from "next";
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
      <body className="min-h-full flex flex-col bg-background text-foreground">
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
