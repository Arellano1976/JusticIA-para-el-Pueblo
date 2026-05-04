'use client';

import { useEffect, useRef } from 'react';
import { track } from '@/lib/track';

const HOME_URL = 'https://www.justiciaparaelpueblo.com/';

interface CompareRow {
  feature: string;
  arellano: string;
  diy: string;
  otro: string;
  arellanoGood?: boolean;
  diyBad?: boolean;
  otroBad?: boolean;
}

const ROWS: CompareRow[] = [
  {
    feature: 'Costo',
    arellano: 'Desde $249 MXN',
    diy: 'Gratis… o muy caro',
    otro: '$5,000–$30,000 MXN',
    arellanoGood: true,
    otroBad: true,
  },
  {
    feature: 'Tiempo de entrega',
    arellano: '24 horas',
    diy: 'Días o semanas',
    otro: '1–4 semanas',
    arellanoGood: true,
    diyBad: true,
    otroBad: true,
  },
  {
    feature: 'Formato aceptado por juzgados',
    arellano: 'Sí, certificado',
    diy: 'Muy probablemente no',
    otro: 'Depende',
    arellanoGood: true,
    diyBad: true,
  },
  {
    feature: 'Fundamento legal correcto',
    arellano: 'Siempre',
    diy: 'Sin garantía',
    otro: 'Depende del abogado',
    arellanoGood: true,
    diyBad: true,
  },
  {
    feature: 'Personalizado por estado',
    arellano: 'Sí, 32 estados',
    diy: 'No',
    otro: 'Parcialmente',
    arellanoGood: true,
    diyBad: true,
  },
  {
    feature: 'Word + PDF descargable',
    arellano: 'Incluido',
    diy: 'No',
    otro: 'Extra o no disponible',
    arellanoGood: true,
    diyBad: true,
    otroBad: true,
  },
];

const MOBILE_CARDS = [
  {
    title: 'Hazlo solo (sin ayuda)',
    highlighted: false,
    rows: ROWS.map(r => ({ label: r.feature, value: r.diy, bad: r.diyBad })),
  },
  {
    title: 'Arellano Law + JusticIA',
    highlighted: true,
    rows: ROWS.map(r => ({ label: r.feature, value: r.arellano, bad: false })),
  },
  {
    title: 'Abogado tradicional',
    highlighted: false,
    rows: ROWS.map(r => ({ label: r.feature, value: r.otro, bad: r.otroBad })),
  },
];

export function Comparativo() {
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
    <section className="al-compare al-section" id="comparativo" aria-label="Comparativo de opciones">
      <div className="al-container">
        <div className="al-reveal" ref={revealRef}>
          <p className="al-eyebrow">¿Por qué elegirnos?</p>
          <h2 className="al-section-title">
            La <em>diferencia</em> que marca un documento profesional
          </h2>
          <p className="al-section-subtitle">
            Un documento mal redactado puede hacer que pierdas tu caso antes de empezar.
            Compara tus opciones y toma la mejor decisión.
          </p>
        </div>

        {/* Versión móvil — cards */}
        <div className="al-compare-mobile" role="list" aria-label="Comparativo de opciones">
          {MOBILE_CARDS.map(card => (
            <div
              key={card.title}
              className={`al-compare-card${card.highlighted ? ' highlighted' : ''}`}
              role="listitem"
            >
              <div className="al-compare-card-title">{card.title}</div>
              {card.rows.map(row => (
                <div key={row.label} className="al-compare-row">
                  <span className="al-compare-row-label">{row.label}</span>
                  <span className={`al-compare-row-value${row.bad ? ' bad' : ''}`}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Versión desktop — tabla */}
        <div
          className="al-compare-table"
          role="table"
          aria-label="Tabla comparativa de servicios legales"
        >
          {/* Headers */}
          <div className="al-compare-cell al-compare-header" role="columnheader">Característica</div>
          <div className="al-compare-cell al-compare-header" role="columnheader">Hazlo solo</div>
          <div
            className="al-compare-cell al-compare-header highlighted"
            role="columnheader"
          >
            Arellano Law + JusticIA
          </div>
          <div className="al-compare-cell al-compare-header" role="columnheader">Abogado tradicional</div>

          {/* Data rows */}
          {ROWS.map(row => (
            <>
              <div key={`f-${row.feature}`} className="al-compare-cell al-compare-cell-feature" role="cell">
                {row.feature}
              </div>
              <div
                key={`d-${row.feature}`}
                className={`al-compare-cell${row.diyBad ? ' al-compare-cell-bad' : ''}`}
                role="cell"
              >
                {row.diy}
              </div>
              <div
                key={`a-${row.feature}`}
                className={`al-compare-cell al-compare-col-highlighted${row.arellanoGood ? ' al-compare-cell-good' : ''}`}
                role="cell"
              >
                {row.arellano}
              </div>
              <div
                key={`o-${row.feature}`}
                className={`al-compare-cell${row.otroBad ? ' al-compare-cell-bad' : ''}`}
                role="cell"
              >
                {row.otro}
              </div>
            </>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <a
            href={HOME_URL}
            className="al-cta-primary"
            onClick={() => track('InitiateCheckout', { source: 'comparativo' })}
          >
            Quiero mi documento profesional
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
