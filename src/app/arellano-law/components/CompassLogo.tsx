'use client';

import { useEffect, useRef } from 'react';

export function CompassLogo() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // Después de ~2.4s (último delay 1.4s + 1s de animación), añadir glow pulse
    const timer = setTimeout(() => {
      svgRef.current?.classList.add('assembled');
    }, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="al-hero-visual">
      <div className="al-compass">
        <svg
          ref={svgRef}
          className="al-compass-svg"
          viewBox="0 0 500 500"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Rosa de los vientos — Fiat Iustitia et Pereat Mundus"
          role="img"
        >
          <defs>
            <path id="topArc" d="M 30 250 A 220 220 0 0 1 470 250" fill="none"/>
            <path id="bottomArc" d="M 30 250 A 220 220 0 0 0 470 250" fill="none"/>
          </defs>

          {/* Pieza 1 — Anillos exteriores */}
          <g className="al-compass-piece">
            <circle cx="250" cy="250" r="240" fill="none" stroke="#F0F0F0" strokeWidth="3"/>
            <circle cx="250" cy="250" r="200" fill="none" stroke="#F0F0F0" strokeWidth="3"/>
            <circle cx="250" cy="20" r="2.5" fill="#F0F0F0"/>
            <circle cx="250" cy="480" r="2.5" fill="#F0F0F0"/>
            <circle cx="20" cy="250" r="2.5" fill="#F0F0F0"/>
            <circle cx="480" cy="250" r="2.5" fill="#F0F0F0"/>
          </g>

          {/* Pieza 2 — Texto latino arriba */}
          <g className="al-compass-piece">
            <text fontFamily="Cinzel, serif" fontSize="22" fontWeight="700" fill="#F0F0F0" letterSpacing="6">
              <textPath href="#topArc" startOffset="50%" textAnchor="middle">
                FIAT · IUSTITIA · ET · PEREAT · MUNDUS
              </textPath>
            </text>
          </g>

          {/* Pieza 3 — Texto latino abajo */}
          <g className="al-compass-piece">
            <text fontFamily="Cinzel, serif" fontSize="22" fontWeight="700" fill="#F0F0F0" letterSpacing="6">
              <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
                FIAT · IUSTITIA · ET · PEREAT · MUNDUS
              </textPath>
            </text>
          </g>

          {/* Pieza 4 — Anillo medio con marcas */}
          <g className="al-compass-piece">
            <circle cx="250" cy="250" r="180" fill="none" stroke="#F0F0F0" strokeWidth="1"/>
            <circle cx="250" cy="250" r="160" fill="none" stroke="#F0F0F0" strokeWidth="1"/>
            <g stroke="#F0F0F0" fill="none">
              <g strokeWidth="1.5">
                {[0,30,60,90,120,150,180,210,240,270,300,330].map(deg => (
                  <line key={deg} x1="250" y1="160" x2="250" y2="180" transform={`rotate(${deg} 250 250)`}/>
                ))}
              </g>
              <g strokeWidth="0.8">
                {[15,45,75,105,135,165,195,225,255,285,315,345].map(deg => (
                  <line key={deg} x1="250" y1="167" x2="250" y2="180" transform={`rotate(${deg} 250 250)`}/>
                ))}
              </g>
            </g>
          </g>

          {/* Pieza 5 — Puntas cardinales N y S */}
          <g className="al-compass-piece">
            <path d="M 250 95 L 263 250 L 250 250 Z" fill="#0A0A0A" stroke="#F0F0F0" strokeWidth="0.6"/>
            <path d="M 250 95 L 237 250 L 250 250 Z" fill="#F0F0F0"/>
            <path d="M 250 405 L 263 250 L 250 250 Z" fill="#F0F0F0"/>
            <path d="M 250 405 L 237 250 L 250 250 Z" fill="#0A0A0A" stroke="#F0F0F0" strokeWidth="0.6"/>
          </g>

          {/* Pieza 6 — Puntas cardinales E y O */}
          <g className="al-compass-piece">
            <path d="M 405 250 L 250 263 L 250 250 Z" fill="#F0F0F0"/>
            <path d="M 405 250 L 250 237 L 250 250 Z" fill="#0A0A0A" stroke="#F0F0F0" strokeWidth="0.6"/>
            <path d="M 95 250 L 250 263 L 250 250 Z" fill="#0A0A0A" stroke="#F0F0F0" strokeWidth="0.6"/>
            <path d="M 95 250 L 250 237 L 250 250 Z" fill="#F0F0F0"/>
          </g>

          {/* Pieza 7 — Puntas intermedias NE/SE/SW/NW */}
          <g className="al-compass-piece">
            {[45, 135, 225, 315].map(deg => (
              <g key={deg} transform={`rotate(${deg} 250 250)`}>
                <path d="M 250 130 L 257 250 L 250 250 Z" fill="#0A0A0A" stroke="#F0F0F0" strokeWidth="0.5"/>
                <path d="M 250 130 L 243 250 L 250 250 Z" fill="#F0F0F0"/>
              </g>
            ))}
          </g>

          {/* Pieza 8 — Rayos cortos */}
          <g className="al-compass-piece" fill="#F0F0F0">
            {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map(deg => (
              <path key={deg} d="M 250 165 L 252 250 L 248 250 Z" transform={`rotate(${deg} 250 250)`}/>
            ))}
          </g>

          {/* Pieza 9 — Centro con espiral */}
          <g className="al-compass-piece">
            <circle cx="250" cy="250" r="62" fill="#F0F0F0"/>
            <circle cx="250" cy="250" r="62" fill="none" stroke="#0A0A0A" strokeWidth="1.5"/>
            <g fill="#0A0A0A">
              {[
                [250,195],[289,211],[305,250],[289,289],[250,305],[211,289],[195,250],[211,211],
                [270,198],[298,222],[302,270],[278,298],[230,302],[202,278],[198,230],[222,202]
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r={i < 8 ? 2.2 : 1.5}/>
              ))}
            </g>
            <g fill="none" stroke="#0A0A0A" strokeWidth="0.7">
              {[48,44,40,36,32,28,24,20,16,12,8,4].map(r => (
                <circle key={r} cx="250" cy="250" r={r}/>
              ))}
            </g>
            <circle cx="250" cy="250" r="2" fill="#0A0A0A"/>
          </g>
        </svg>
      </div>
      <div className="al-compass-latin">Firma Legal · +25 años · Cobertura Nacional</div>
    </div>
  );
}
