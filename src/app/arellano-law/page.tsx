// Fase 1 compuesta — se irá actualizando a medida que se crean los componentes
import { UrgencyBar } from './components/UrgencyBar';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Abogado } from './components/Abogado';
import { Servicios } from './components/Servicios';
import { Comparativo } from './components/Comparativo';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';
import { Footer } from './components/Footer';

export default function ArellanoLawPage() {
  return (
    <>
      <UrgencyBar />
      <Nav />
      <Hero />
      <Abogado />
      <Servicios />
      <Comparativo />
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
