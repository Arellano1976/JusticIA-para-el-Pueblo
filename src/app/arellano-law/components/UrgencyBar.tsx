'use client';

import { useEffect, useState } from 'react';

const MESSAGES = [
  '⚖ Consulta gratuita hoy — cupos limitados',
  '📋 Documento listo en 24 horas',
  '✅ Más de 1,200 casos ganados en México',
  '🔒 Confidencialidad garantizada',
];

export function UrgencyBar() {
  const [active, setActive] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setActive(true), 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(i => (i + 1) % MESSAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`al-urgency-bar${active ? ' active' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="al-urgency-text">{MESSAGES[msgIdx]}</span>
    </div>
  );
}
