'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/track';

const HOME_URL = 'https://www.justiciaparaelpueblo.com/';

interface Stat {
  target: number;
  suffix: string;
  label: string;
}

const STATS: Stat[] = [
  { target: 25, suffix: '+', label: 'Años de experiencia' },
  { target: 1200, suffix: '+', label: 'Casos resueltos' },
  { target: 32, suffix: '', label: 'Estados con cobertura' },
  { target: 98, suffix: '%', label: 'Clientes satisfechos' },
];

function useCounter(target: number, duration = 1800, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setValue(target); clearInterval(timer); }
      else setValue(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return value;
}

function AnimatedStat({ stat, active }: { stat: Stat; active: boolean }) {
  const value = useCounter(stat.target, 1800, active);
  return (
    <div className="al-stat">
      <div className="al-stat-number">
        {value.toLocaleString('es-MX')}{stat.suffix}
      </div>
      <div className="al-stat-label">{stat.label}</div>
    </div>
  );
}

export function Abogado() {
  const sectionRef = useRef<HTMLElement>(null);
  const [statsActive, setStatsActive] = useState(false);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // Stats counter trigger
    const statsEl = sectionRef.current;
    if (!statsEl) return;
    const statsObs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsActive(true); },
      { threshold: 0.3 }
    );
    statsObs.observe(statsEl);

    // Reveal animations
    const revealObs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      },
      { threshold: 0.1 }
    );
    revealRefs.current.forEach(el => el && revealObs.observe(el));

    return () => { statsObs.disconnect(); revealObs.disconnect(); };
  }, []);

  const addRevealRef = (el: HTMLElement | null, idx: number) => {
    revealRefs.current[idx] = el;
  };

  return (
    <section
      className="al-abogado al-section"
      id="abogado"
      ref={sectionRef}
      aria-label="El Abogado"
    >
      <div className="al-container">
        <div className="al-abogado-grid">
          {/* Imagen */}
          <div
            className="al-abogado-img-wrap al-reveal"
            ref={el => addRevealRef(el, 0)}
            aria-label="Foto del Mtro. Arturo Arellano Guzmán"
          >
            <div className="al-abogado-placeholder" aria-hidden="true">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="36" r="18" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M14 90c0-20 16-36 36-36s36 16 36 36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="al-abogado-caption">
              <div className="al-abogado-caption-name">MTRO. ARTURO ARELLANO GUZMÁN</div>
              <div className="al-abogado-caption-meta">Abogado Litigante · Cédula 3271084</div>
            </div>
          </div>

          {/* Contenido */}
          <div className="al-abogado-content">
            <div className="al-reveal" ref={el => addRevealRef(el, 1)}>
              <p className="al-eyebrow">El Abogado</p>
              <blockquote className="al-abogado-quote">
                "La justicia no es un privilegio de los ricos. Cada mexicano merece defensa
                profesional, sin importar su situación económica."
              </blockquote>
              <p className="al-abogado-bio">
                El Mtro. Arturo Arellano Guzmán cuenta con más de 25 años de experiencia litigando
                en juzgados de todo México. Especialista en derecho familiar, penal y civil,
                ha representado a más de 1,200 familias en procesos que van desde pensiones
                alimenticias hasta amparos constitucionales. Su despacho, con sede en Guadalajara,
                ofrece ahora documentos legales profesionales en línea para llegar a más personas
                en toda la República.
              </p>
            </div>

            {/* Stats */}
            <div className="al-stats al-reveal" ref={el => addRevealRef(el, 2)}>
              {STATS.map((stat, i) => (
                <AnimatedStat key={i} stat={stat} active={statsActive} />
              ))}
            </div>

            {/* Credenciales */}
            <div className="al-credentials al-reveal" ref={el => addRevealRef(el, 3)}>
              {[
                { icon: 'shield', text: 'Cédula 3271084' },
                { icon: 'star', text: 'UNAM · Derecho' },
                { icon: 'check', text: 'Barra Mex. de Abogados' },
                { icon: 'map', text: 'Cobertura Nacional' },
              ].map(({ icon, text }) => (
                <span key={text} className="al-credential-badge">
                  <CredIcon name={icon} />
                  {text}
                </span>
              ))}
            </div>

            <div className="al-reveal" style={{ marginTop: 32 }} ref={el => addRevealRef(el, 4)}>
              <a
                href={HOME_URL}
                className="al-cta-primary"
                onClick={() => track('Lead', { source: 'abogado' })}
              >
                Obtener mi documento legal
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CredIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    shield: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    star: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    map: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
        <line x1="8" y1="2" x2="8" y2="18"/>
        <line x1="16" y1="6" x2="16" y2="22"/>
      </svg>
    ),
  };
  return <>{icons[name]}</>;
}
