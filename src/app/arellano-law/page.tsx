"use client";

// Above-fold: imports estáticos para carga inmediata
import dynamic from 'next/dynamic';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';

// Below-fold / no críticos: dynamic import para reducir JS inicial y mejorar INP
const UrgencyBar = dynamic(
  () => import('./components/UrgencyBar').then(m => ({ default: m.UrgencyBar })),
  { ssr: false }
);
const Abogado = dynamic(
  () => import('./components/Abogado').then(m => ({ default: m.Abogado })),
  { ssr: false }
);
const Servicios = dynamic(
  () => import('./components/Servicios').then(m => ({ default: m.Servicios })),
  { ssr: false }
);
const PracticaLegal = dynamic(
  () => import('./components/PracticaLegal').then(m => ({ default: m.PracticaLegal })),
  { ssr: false }
);
const Comparativo = dynamic(
  () => import('./components/Comparativo').then(m => ({ default: m.Comparativo })),
  { ssr: false }
);
const FloatingWhatsapp = dynamic(
  () => import('./components/FloatingWhatsapp').then(m => ({ default: m.FloatingWhatsapp })),
  { ssr: false }
);

export default function ArellanoLawPage() {
  return (
    <>
      <UrgencyBar />
      <Nav />
      <Hero />
      <Abogado />
      <PracticaLegal />
      <Servicios />
      <Comparativo />
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
