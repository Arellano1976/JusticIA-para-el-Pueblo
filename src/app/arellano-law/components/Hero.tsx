'use client';

import { useEffect, useRef, useState } from 'react';
import { CompassLogo } from './CompassLogo';
import { track } from '@/lib/track';

const HOME_URL = 'https://www.justiciaparaelpueblo.com/';
const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '523332703381';
const WA_MESSAGE = encodeURIComponent(
  'Hola Mtro. Arellano, vi su página y me gustaría obtener asesoría legal. ¿Podría ayudarme?'
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

const HOOKS = [
  'Sin abogado, pierdes hasta lo que mereces',
  'Un documento mal redactado puede costarte el caso',
  'La justicia no espera — tú tampoco deberías',
  'Más de 25 años defendiendo a las familias mexicanas',
  'Listo para presentar en 24 horas',
  'Formato oficial aceptado en todos los juzgados',
  'Sin abogado, pierdes hasta lo que mereces',
  'Un documento mal redactado puede costarte el caso',
  'La justicia no espera — tú tampoco deberías',
  'Más de 25 años defendiendo a las familias mexicanas',
  'Listo para presentar en 24 horas',
  'Formato oficial aceptado en todos los juzgados',
];

interface Particle {
  id: number;
  left: string;
  top: string;
  delay: string;
  duration: string;
  size: string;
}

function buildParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 12}s`,
    duration: `${10 + Math.random() * 8}s`,
    size: Math.random() > 0.6 ? '3px' : '2px',
  }));
}

export function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const revealRef = useRef<HTMLDivElement>(null);

  // Build particles client-side to avoid hydration mismatch
  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    setParticles(buildParticles(isMobile ? 10 : 20));
  }, []);

  // Scroll reveal
  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section className="al-hero al-section" id="inicio" aria-label="Inicio">
        {/* Particles */}
        <div className="al-particles" aria-hidden="true">
          {particles.map(p => (
            <span
              key={p.id}
              className="al-particle"
              style={{
                left: p.left,
                top: p.top,
                animationDelay: p.delay,
                animationDuration: p.duration,
                width: p.size,
                height: p.size,
              }}
            />
          ))}
        </div>

        <div className="al-container">
          <div className="al-hero-grid al-reveal" ref={revealRef}>
            {/* Contenido */}
            <div className="al-hero-content">
              <p className="al-hero-eyebrow">Arellano Law Firm · Guadalajara, México</p>

              <h1 className="al-hero-headline">
                Tu caso ya esperó <em>demasiado.</em>
              </h1>

              <p className="al-hero-subtitle">
                Documentos legales, generados por Inteligencia Artificial y Aceptados por todas las Autoridades.
              </p>
              <p className="al-hero-subtitle" style={{ marginTop: '12px', fontSize: '1.25em', color: 'var(--dorado-sello)', textDecoration: 'underline', textUnderlineOffset: '4px', fontWeight: 600 }}>
                Abogados Especialistas a un Click de distancia, listos para resolver tu asunto.
              </p>

              <ul className="al-hero-trust" aria-label="Garantías">
                <li className="al-hero-trust-item">Documento listo en 5&nbsp;min.</li>
                <li className="al-hero-trust-item">Formato oficial para tu estado</li>
                <li className="al-hero-trust-item">Word&nbsp;+&nbsp;PDF incluidos</li>
                <li className="al-hero-trust-item">Respaldo de abogado</li>
              </ul>

              <a
                href={WA_URL}
                className="al-cta-primary"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('Contact', { source: 'whatsapp_hero' })}
                aria-label="Contáctanos vía WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '1.2em', height: '1.2em', flexShrink: 0 }} aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Asesoría Legal sin costo vía WhatsApp
              </a>
            </div>

            {/* Compass */}
            <CompassLogo />
          </div>
        </div>
      </section>

      {/* ── Hooks Marquee ── */}
      <div className="al-hooks" aria-hidden="true">
        <div className="al-hooks-track">
          {HOOKS.map((hook, i) => (
            <span key={i} className="al-hook-item">{hook}</span>
          ))}
        </div>
      </div>
    </>
  );
}
