'use client';

import { useEffect, useRef } from 'react';
import { track } from '@/lib/track';

const HOME_URL = 'https://www.justiciaparaelpueblo.com/';
const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '523311018309';
const WA_MESSAGE = encodeURIComponent(
  'Hola Mtro. Arellano, vi su página y me gustaría obtener asesoría legal. ¿Podría ayudarme?'
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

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
    arellano: 'Desde $498 MXN',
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
            href={WA_URL}
            className="al-cta-primary"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('Contact', { source: 'whatsapp_comparativo' })}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '1.2em', height: '1.2em', flexShrink: 0 }} aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Contáctanos vía WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
