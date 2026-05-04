'use client';

import { useEffect, useState } from 'react';
import { track } from '@/lib/track';

const HOME_URL = 'https://www.justiciaparaelpueblo.com/';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [urgencyActive, setUrgencyActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setUrgencyActive(y > window.innerHeight * 0.3);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`al-nav${scrolled ? ' scrolled' : ''}${urgencyActive ? ' urgency-active' : ''}`}
      aria-label="Navegación principal"
    >
      <div className="al-container">
        <div className="al-nav-inner">
          {/* Brand */}
          <a href="#" className="al-nav-brand" aria-label="Arellano Law Firm">
            <span className="al-nav-brand-mark">
              <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.8"/>
                <path d="M50 12 L54 50 L50 88 L46 50 Z" fill="currentColor"/>
                <path d="M12 50 L50 54 L88 50 L50 46 Z" fill="currentColor"/>
                <path d="M22 22 L52 50 L78 78 L50 50 Z" fill="currentColor" opacity="0.6"/>
                <path d="M78 22 L50 50 L22 78 L50 50 Z" fill="currentColor" opacity="0.6"/>
                <circle cx="50" cy="50" r="6" fill="currentColor"/>
              </svg>
            </span>
            <span className="al-nav-brand-text">
              <span className="al-nav-brand-name">ARELLANO LAW FIRM</span>
              <span className="al-nav-brand-sub">En colaboración con JusticIA para el Pueblo</span>
            </span>
          </a>

          {/* Links desktop */}
          <ul className="al-nav-links">
            <li><a href="#abogado">El Abogado</a></li>
            <li><a href="#areas">Servicios</a></li>
            <li><a href="#voces">Casos</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>

          {/* Acciones */}
          <div className="al-nav-actions">
            <a
              href={HOME_URL}
              className="al-nav-doc-cta"
              aria-label="Generar documento legal"
              onClick={() => track('InitiateCheckout', { source: 'nav' })}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
              <span className="al-nav-doc-text-long">Generar documento</span>
              <span className="al-nav-doc-text-short">Documento</span>
              <span className="al-nav-doc-text-micro" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
