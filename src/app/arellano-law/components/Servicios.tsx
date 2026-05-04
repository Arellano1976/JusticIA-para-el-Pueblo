'use client';

import { useEffect, useRef } from 'react';
import { track } from '@/lib/track';

const HOME_URL = 'https://www.justiciaparaelpueblo.com/';

interface Servicio {
  icon: string;
  badge: string;
  title: string;
  price: string;
  desc: string;
}

const SERVICIOS: Servicio[] = [
  {
    icon: 'alimentos',
    badge: 'Urgente',
    title: 'Pensión Alimenticia',
    price: 'Desde $249 MXN',
    desc: 'Demanda de pensión alimenticia para tus hijos o dependientes. Formato oficial listo para presentar ante el juzgado de tu estado.',
  },
  {
    icon: 'divorcio',
    badge: 'Popular',
    title: 'Divorcio Voluntario',
    price: 'Desde $349 MXN',
    desc: 'Convenio de divorcio incausado de mutuo acuerdo. Incluye convenio de bienes, guarda y custodia, y régimen de visitas.',
  },
  {
    icon: 'denuncia',
    badge: 'Rápido',
    title: 'Denuncia ante MP',
    price: 'Desde $199 MXN',
    desc: 'Escrito de denuncia penal formal ante el Ministerio Público. Redactado con todos los requisitos del Código Nacional de Procedimientos Penales.',
  },
  {
    icon: 'amparo',
    badge: 'Especializado',
    title: 'Amparo Indirecto',
    price: 'Desde $599 MXN',
    desc: 'Demanda de amparo indirecto contra actos de autoridad. Incluye análisis de actos reclamados y fundamentos constitucionales.',
  },
  {
    icon: 'arrendamiento',
    badge: 'Efectivo',
    title: 'Demanda de Desahucio',
    price: 'Desde $299 MXN',
    desc: 'Demanda de terminación de contrato de arrendamiento por falta de pago u otras causas. Válida ante juzgados civiles de todo México.',
  },
  {
    icon: 'laboral',
    badge: 'Derechos',
    title: 'Demanda Laboral',
    price: 'Desde $399 MXN',
    desc: 'Demanda ante el Tribunal Laboral por despido injustificado, falta de pago de prestaciones o actos de discriminación laboral.',
  },
  {
    icon: 'civil',
    badge: 'Civil',
    title: 'Contrato Civil',
    price: 'Desde $249 MXN',
    desc: 'Contratos de compraventa, préstamo con pagaré, comodato y otros documentos civiles con validez legal en toda la República Mexicana.',
  },
];

function ServiceIcon({ type }: { type: string }) {
  const paths: Record<string, React.ReactNode> = {
    alimentos: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </>
    ),
    divorcio: (
      <>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </>
    ),
    denuncia: (
      <>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </>
    ),
    amparo: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </>
    ),
    arrendamiento: (
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </>
    ),
    laboral: (
      <>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </>
    ),
    civil: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </>
    ),
  };

  return (
    <svg
      className="al-area-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type] ?? paths.civil}
    </svg>
  );
}

export function Servicios() {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="al-areas al-section" id="areas" aria-label="Servicios legales">
      <div className="al-container">
        <div className="al-areas-header al-reveal" ref={revealRef}>
          <p className="al-eyebrow">Servicios Legales</p>
          <h2 className="al-section-title">
            Documentos legales <em>profesionales</em> para cada situación
          </h2>
          <p className="al-section-subtitle">
            Redactados por el Mtro. Arellano con la estructura y el lenguaje que exigen los
            juzgados mexicanos. Listos en 24 horas, en Word y PDF.
          </p>

          {/* Scroll hint móvil */}
          <div className="al-scroll-hint" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            Desliza para ver más servicios
          </div>
        </div>

        {/* Carrusel */}
        <div className="al-carousel" role="list" aria-label="Lista de servicios legales">
          {SERVICIOS.map((s) => (
            <a
              key={s.title}
              href={HOME_URL}
              className="al-area-card"
              role="listitem"
              onClick={() => track('ViewContent', { content_name: s.title, source: 'servicios' })}
              aria-label={`${s.title} — ${s.price}`}
            >
              <div className="al-area-card-header">
                <ServiceIcon type={s.icon} />
                <span className="al-area-badge">{s.badge}</span>
              </div>
              <h3 className="al-area-title">{s.title}</h3>
              <p className="al-area-price">
                <strong>{s.price}</strong>
              </p>
              <p className="al-area-desc">{s.desc}</p>
              <span className="al-area-link">
                Obtener documento
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
